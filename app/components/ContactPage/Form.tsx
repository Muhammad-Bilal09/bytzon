"use client"
import { useState } from 'react';
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { contactDetails } from '@/data/contact';
import { services } from '@/data/services';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notificationNote, setNotificationNote] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit form');
      }

      const result = await response.json();
      setNotificationNote(
        result.emailNotification === 'sent'
          ? null
          : 'Your message was saved, but the team email notification could not be confirmed.',
      );
      
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);

    } catch (err: any) {
      console.error('Form submission error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      title: "Email",
      value: contactDetails.email,
      href: `mailto:${contactDetails.email}`
    },
    {
      icon: PhoneIcon,
      title: "Phone",
      value: contactDetails.phone,
      href: `tel:${contactDetails.phone}`
    },
    {
      icon: MapPinIcon,
      title: "Address",
      value: contactDetails.address,
      href: "#"
    }
  ];

  return (
    <div className='mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:px-8 mb-20'>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-12 items-start'>
        
        <div className='space-y-8 bg-white border border-gray-150 rounded-3xl p-6 sm:p-8 shadow-sm'>
          <div>
            <h3 className='text-2xl font-extrabold text-gray-950 mb-3'>Contact Info</h3>
            <p className='text-gray-500 text-sm leading-relaxed'>Get in touch with us through any of these channels. We&apos;re here to help!</p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <a key={index} href={info.href} className='flex items-start space-x-4 p-3 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all duration-200 group'>
                  <div className='flex-shrink-0'>
                    <div className='flex items-center justify-center h-10 w-10 rounded-xl bg-purple/5 group-hover:scale-105 transition-all text-purple'>
                      <Icon className='h-5 w-5' />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className='text-sm font-bold text-gray-900'>{info.title}</h4>
                    <p className='break-words text-xs text-gray-500 group-hover:text-purple transition-colors'>{info.value}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className='pt-6 border-t border-gray-100'>
            <h4 className='text-sm font-bold text-gray-900 mb-3'>Business Hours</h4>
            <div className='space-y-1.5 text-xs text-gray-500 leading-relaxed'>
              <p>Monday - Friday: 9:00 AM - 6:00 PM PKT</p>
            </div>
          </div>
        </div>

        <div className='lg:col-span-2'>
          <div className='bg-white border border-gray-150 rounded-3xl p-6 sm:p-10 md:p-12 shadow-sm relative overflow-hidden'>
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple/5 rounded-full blur-2xl"></div>
            
            <h3 className='text-2xl sm:text-3xl font-extrabold text-gray-950 mb-8'>Send us a Message</h3>
            
            {submitted ? (
              <div className='bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-xl text-sm'>
                <p className='font-bold'>Thank you for your message!</p>
                <p className="mt-1">We&apos;ll get back to you as soon as possible.</p>
                {notificationNote && <p className="mt-2 text-amber-800">{notificationNote}</p>}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className='space-y-6'>
                {error && (
                  <div className='bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm'>
                    <p>{error}</p>
                  </div>
                )}

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div>
                    <label htmlFor="name" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className='w-full px-4 py-3 rounded-xl border border-gray-250 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm'
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className='w-full px-4 py-3 rounded-xl border border-gray-250 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm'
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                  <div>
                    <label htmlFor="phone" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className='w-full px-4 py-3 rounded-xl border border-gray-250 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm'
                      placeholder="+92 312 7289412"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className='w-full px-4 py-3 rounded-xl border border-gray-250 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm'
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Service of Interest</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className='w-full px-4 py-3 rounded-xl border border-gray-250 bg-white focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm'
                  >
                    <option value="">Select a service (optional)</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.name}>{service.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className='block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2'>Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className='w-full px-4 py-3 rounded-xl border border-gray-250 focus:outline-none focus:border-purple focus:ring-2 focus:ring-purple-100 transition-all text-sm resize-none'
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className='btn-primary w-full gap-2 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;