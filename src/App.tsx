import { useState } from 'react';
import { z } from 'zod';

import checkIcon from './assets/icon-list.svg';
import successIcon from './assets/icon-success.svg';
import desktopHeroImage from './assets/illustration-sign-up-desktop.svg';
import mobileHeroImage from './assets/illustration-sign-up-mobile.svg';
import tabletHeroImage from './assets/illustration-sign-up-tablet.svg';

const newsletterSchema = z.object({
  email: z.string().trim().min(1, 'Valid email required').pipe(z.email('Valid email required')),
});

function App() {
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [confirmedEmail, setConfirmedEmail] = useState<string>('');

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = newsletterSchema.safeParse({ email });

    if (!result.success) {
      const msg = z.flattenError(result.error).fieldErrors.email?.[0] ?? 'Valid email required';
      setEmailError(msg);
      return;
    }

    setEmailError(null);
    setConfirmedEmail(result.data.email);
    setIsSuccess(true);
  }

  function handleDismiss() {
    setIsSuccess(false);
    setEmail('');
    setConfirmedEmail('');
  }

  return (
    <main className='flex flex-col items-center justify-center min-h-screen bg-blue-800'>
      {!isSuccess ? (
        <div className='w-full bg-white mx-auto sm:p-10 sm:max-w-[608px] sm:rounded-4xl lg:grid lg:grid-cols-[1fr_400px] lg:items-center lg:gap-16 lg:py-6 lg:px-8 lg:max-w-[904px]'>
          <picture className='lg:col-start-2'>
            <source srcSet={desktopHeroImage} media='(min-width: 1024px)' />
            <source srcSet={tabletHeroImage} media='(min-width: 540px)' />
            <img src={mobileHeroImage} alt='Hero Image' className='w-full h-auto' />
          </picture>
          <div className='px-6 pt-10 pb-11 space-y-10 sm:p-10 lg:p-0 lg:col-start-1 lg:row-start-1'>
            <div className='space-y-6'>
              <h1 className='text-preset-1 text-blue-800'>Stay updated!</h1>
              <p className='text-preset-2-regular text-blue-700'>
                Join 60,000+ product managers receiving monthly updates on:
              </p>
              <ul className='space-y-2'>
                <li className='flex gap-4 text-blue-800'>
                  <span>
                    <img src={checkIcon} width={21} height={21} alt='' />
                  </span>
                  Product discovery and building what matters
                </li>
                <li className='flex gap-4 text-blue-800'>
                  <span>
                    <img src={checkIcon} width={21} height={21} alt='' />
                  </span>
                  Measuring to ensure updates are a success
                </li>
                <li className='flex gap-4 text-blue-800'>
                  <span>
                    <img src={checkIcon} width={21} height={21} alt='' />
                  </span>
                  And much more!
                </li>
              </ul>
            </div>
            <form noValidate onSubmit={handleSubmit} className='space-y-6'>
              <div className='space-y-2'>
                <div className='flex items-center justify-between'>
                  <label htmlFor='email' className='block text-preset-3 text-blue-700'>
                    Email address
                  </label>
                  {emailError ? (
                    <p id='email-error' role='alert' className='text-preset-3 text-red'>
                      {emailError}
                    </p>
                  ) : null}
                </div>
                <input
                  type='email'
                  id='email'
                  name='email'
                  autoComplete='email'
                  placeholder='email@company.com'
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  aria-invalid={emailError ? true : undefined}
                  aria-describedby={emailError ? 'email-error' : undefined}
                  className={`w-full p-4 text-blue-700 rounded-md border ${
                    emailError ? 'border-red text-red bg-red-100 placeholder:text-red/70' : 'border-blue-700 bg-white'
                  }`}
                />
              </div>
              <button
                type='submit'
                className='group relative w-full overflow-hidden rounded-md bg-blue-800 p-4 cursor-pointer text-white hover:shadow-lg transition-shadow duration-400'
              >
                <span
                  aria-hidden
                  className='pointer-events-none absolute inset-0 bg-linear-to-r from-linear-start to-linear-end opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100'
                />
                <span className='relative z-10'>Subscribe to monthly newsletter</span>
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className='w-full max-sm:min-h-screen pt-37 pb-18 px-6 bg-white mx-auto flex flex-col items-center justify-between sm:max-w-[504px] sm:rounded-4xl sm:p-16'>
          <div className='space-y-8 mb-8'>
            <img src={successIcon} width={64} height={64} alt='' className='w-16 h-16' />
            <h1 className='text-preset-1 text-blue-800'>Thanks for subscribing!</h1>
            <p className='text-preset-2-regular text-blue-700'>
              A confirmation email has been sent to{' '}
              <span className='text-preset-2 text-blue-800'>{confirmedEmail}</span>. Please open it and click the button
              inside to confirm your subscription.
            </p>
          </div>
          <button
            type='button'
            onClick={handleDismiss}
            className='group relative w-full overflow-hidden rounded-md bg-blue-800 p-4 cursor-pointer text-white hover:shadow-lg transition-shadow duration-400'
          >
            <span
              aria-hidden
              className='pointer-events-none absolute inset-0 bg-linear-to-r from-linear-start to-linear-end opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100'
            />
            <span className='relative z-10'>Dismiss message</span>
          </button>
        </div>
      )}
    </main>
  );
}

export default App;
