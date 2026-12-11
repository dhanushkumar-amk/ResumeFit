"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { Check, Loader2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../configs/api';
import { updateUser } from '../../store/authSlice';
import ScrollReveal from './ScrollReveal';
import Title from './Title';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (typeof window !== 'undefined' && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Pricing = () => {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const [loadingPlan, setLoadingPlan] = useState(null);

  const handleUpgrade = async (planKey) => {
    if (!user || !token) {
      router.push('/app?state=register');
      return;
    }

    setLoadingPlan(planKey);
    try {
      const { data } = await api.post(
        '/api/payments/create-order',
        { plan: planKey },
        { headers: { Authorization: token } }
      );

      if (data.mode === 'sandbox') {
        const verifyRes = await api.post(
          '/api/payments/verify',
          {
            plan: planKey,
            orderId: data.orderId,
            mode: 'sandbox',
          },
          { headers: { Authorization: token } }
        );
        if (verifyRes.data?.user) {
          dispatch(updateUser(verifyRes.data.user));
        }
        toast.success(verifyRes.data?.message || 'Plan activated!');
        router.push('/app');
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error('Failed to load Razorpay checkout. Please try again.');
        return;
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'ResumeFit',
        description: data.planName,
        order_id: data.orderId,
        prefill: {
          name: user.name || '',
          email: user.email || '',
        },
        theme: { color: '#15803D' },
        handler: async (response) => {
          try {
            const verifyRes = await api.post(
              '/api/payments/verify',
              {
                plan: planKey,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              { headers: { Authorization: token } }
            );
            if (verifyRes.data?.user) {
              dispatch(updateUser(verifyRes.data.user));
            }
            toast.success(verifyRes.data?.message || 'Payment verified!');
            router.push('/app');
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Payment verification failed');
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Could not initiate checkout');
    } finally {
      setLoadingPlan(null);
    }
  };

  const pricingPlans = [
    {
      key: 'free',
      name: 'Free',
      price: '₹0',
      period: 'forever',
      description: 'For testing the editor and your first applications.',
      badge: null,
      isPopular: false,
      btnText: user ? 'Current workspace' : 'Get started free',
      btnClass: 'border border-zinc-300 text-zinc-900 hover:bg-zinc-100',
      features: [
        '2 tailored resumes total',
        'Paste job text or link',
        '1 web search try',
        'ATS score & top 3 missing keywords',
        'All 4 resume templates',
        'Clean A4 PDF download',
        '1 saved resume in dashboard',
      ],
      notIncluded: ['Cover letter generator', '.tex LaTeX source export'],
    },
    {
      key: 'monthly',
      name: 'Monthly Pass',
      price: '₹199',
      period: '30 days',
      description: 'For active job searches and fresh graduates.',
      badge: 'Recommended',
      isPopular: true,
      btnText: 'Get 30-day pass',
      btnClass: 'bg-[#15803D] hover:bg-[#166534] text-white',
      features: [
        '10 tailored resumes per month',
        'Job-title web search included',
        '10 company web searches per month',
        'Full ATS breakdown & all missing keywords',
        'All templates + early format access',
        'Matching cover letter per tailoring',
        'Unlimited A4 PDF downloads',
        '10 saved resumes',
        '.tex LaTeX source export included',
      ],
      notIncluded: [],
    },
    {
      key: 'lifetime',
      name: 'Lifetime',
      price: '₹1,499',
      period: 'one-time',
      description: 'Limited to the first 100 buyers.',
      badge: 'Founder offer',
      isPopular: false,
      btnText: 'Claim founder offer',
      btnClass: 'bg-[#09090B] hover:bg-zinc-800 text-white',
      features: [
        '20 tailored resumes per month',
        '20 company web searches per month',
        'Full ATS breakdown & keyword sources',
        'All templates with priority access',
        'Matching cover letter per tailoring',
        'Unlimited A4 PDF downloads',
        '25 saved resumes',
        '.tex LaTeX source export included',
        'No recurring subscriptions',
      ],
      notIncluded: [],
    },
  ];

  return (
    <section
      id="pricing"
      className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 border-t border-zinc-200/80 scroll-mt-12"
    >
      <ScrollReveal>
        <Title
          title="Simple, transparent pricing"
          description="Start free and upgrade only when you need more tailored runs, cover letters, or LaTeX source export."
        />
      </ScrollReveal>

      <div className="max-w-5xl mx-auto w-full mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {pricingPlans.map((plan, index) => (
          <ScrollReveal key={plan.name} delay={index * 60} className="flex flex-col h-full">
            <div
              className={`flex flex-col h-full rounded-xl p-6 bg-white border ${
                plan.isPopular ? 'border-[#15803D]' : 'border-zinc-200/90'
              }`}
            >
              <div className="flex items-center justify-between min-h-[28px]">
                <h3 className="text-lg font-medium text-[#09090B]">{plan.name}</h3>
                {plan.badge && (
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md ${
                      plan.isPopular
                        ? 'bg-emerald-50 text-[#15803D] border border-emerald-200/80'
                        : 'bg-zinc-100 text-zinc-700 border border-zinc-200'
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="text-xs text-zinc-500 mt-2 min-h-[32px]">{plan.description}</p>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-mono-tabular text-3xl font-medium text-[#09090B] tracking-tight">
                  {plan.price}
                </span>
                <span className="text-zinc-500 text-xs">/ {plan.period}</span>
              </div>

              <hr className="border-t border-zinc-200/80 w-full my-5" />

              <ul className="flex flex-col gap-2.5 grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-700 leading-snug">
                    <Check size={16} strokeWidth={1.5} className="text-[#15803D] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}

                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-400 leading-snug">
                    <X size={16} strokeWidth={1.5} className="text-zinc-400 shrink-0 mt-0.5" />
                    <span className="line-through">{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.key === 'free' ? (
                <Link
                  href="/app"
                  className={`mt-8 w-full text-center py-2.5 rounded-lg font-medium text-sm transition-colors block ${plan.btnClass}`}
                >
                  {plan.btnText}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUpgrade(plan.key)}
                  disabled={loadingPlan === plan.key}
                  className={`mt-8 w-full text-center py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${plan.btnClass}`}
                >
                  {loadingPlan === plan.key && <Loader2 size={15} className="animate-spin" />}
                  <span>{user?.plan === plan.key ? 'Add more credits' : plan.btnText}</span>
                </button>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
