'use client'

import { Icon } from '@/components/icons/icon'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import Button from '@/components/ui-components/Button'
import Input from '@/components/ui-components/Input'
import SegmentedButton from '@/components/ui-components/SegmentedButton'
import { useTheme } from '@/context/theme-context'
import Link from 'next/link'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

const Login = () => {
    const [showMore, setShowMore] = useState(false)
    const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email')
    const { toggleTheme } = useTheme()
    const { t } = useTranslation()

    const inputLabel = loginMethod === 'email'
        ? t('email')
        : t('phone')

    const inputPlaceholder =
        loginMethod === 'email' ? 'saeid@gmail.com' : '0912xxxxxxx'

    return (
        <div className="w-full flex justify-between p-10 bg-white dark:bg-gray-950 h-screen">
            <div>
                <LanguageSwitcher />
            </div>

            <div className="w-1/3">
                <div className="
          shadow-xl rounded-3xl 
          border border-gray-200 dark:border-gray-700 
          p-10 
          flex flex-col justify-center items-center gap-6
          bg-white dark:bg-gray-900
        ">
                    <div className="flex flex-col gap-2 items-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                            {t('welcome')}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">
                            {t('continue_to_your_account')}
                        </p>
                    </div>

                    <Button size="lg" variant="outline" fullWidth>
                        {t('login_with_google')}
                    </Button>

                    <div className="flex justify-between gap-4 w-full">
                        <Button size="lg" fullWidth variant="outline">
                            <Icon name="apple" />
                        </Button>
                        <Button size="lg" fullWidth variant="outline">
                            <Icon name="linkedin" />
                        </Button>
                        <Button size="lg" fullWidth variant="outline">
                            <Icon name="X" />
                        </Button>
                    </div>

                    <Button
                        variant="text"
                        size="sm"
                        onClick={() => setShowMore(!showMore)}
                        className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-200"
                    >
                        {showMore ? t('close_options') : t('other_options')}
                    </Button>

                    <div
                        className={`
              w-full overflow-hidden transition-all duration-300 ease-in-out
              ${showMore ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
            `}
                    >
                        <div className="flex gap-1 justify-between w-full">
                            <Button size="sm" fullWidth variant="outline">Discord</Button>
                            <Button size="sm" fullWidth variant="outline">Gitlab</Button>
                            <Button size="sm" fullWidth variant="outline">Github</Button>
                            <Button size="sm" fullWidth variant="outline">Facebook</Button>
                            <Button size="sm" fullWidth variant="outline">Microsoft</Button>
                        </div>
                    </div>

                    <div className="flex gap-4 w-full items-center">
                        <span className="w-full h-[2px] bg-gray-200 dark:bg-gray-700"></span>
                        <p className="whitespace-nowrap text-gray-500 dark:text-gray-400">
                            {t('or_login_with')}
                        </p>
                        <span className="w-full h-[2px] bg-gray-200 dark:bg-gray-700"></span>
                    </div>

                    <SegmentedButton
                        options={[
                            { label: t('email'), value: 'email' },
                            { label: t('phone'), value: 'phone' },
                        ]}
                        defaultValue="email"
                        onChange={(value) => setLoginMethod(value as 'email' | 'phone')}
                    />

                    <Input
                        label={inputLabel}
                        placeholder={inputPlaceholder}
                    />

                    <Button size="lg" fullWidth>
                        {t('continue')}
                        <Icon name='arrow' />
                    </Button>

                    <Button
                        variant="text"
                        size="sm"
                        className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                    >
                        {t('continue_as_guest')}
                    </Button>

                    <div className="
            flex items-center justify-center gap-1 
            border-t border-gray-200 dark:border-gray-700 
            pt-4 mt-4 
            text-gray-500 dark:text-gray-400 
            text-[14px] w-full
          ">
                        <p>{t('by_continuing_you_accept')} </p>
                        <Link className="underline hover:text-gray-700 dark:hover:text-gray-300" href="#">
                            {t('terms_of_service')}
                        </Link>
                        {t('and')}
                        <Link className="underline hover:text-gray-700 dark:hover:text-gray-300" href="#">
                            {t('privacy_policy')}
                        </Link>
                    </div>
                </div>
            </div>

            <div
                onClick={toggleTheme}
                className='bg-gray-100 dark:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer'
            >
                <Icon
                    name="sun"
                    w={28}
                    h={28}
                    className="text-yellow-500 dark:hidden"
                />
                <Icon
                    name="moon"
                    w={28}
                    h={28}
                    className="text-indigo-400 hidden dark:block"
                />
            </div>
        </div>
    )
}

export default Login