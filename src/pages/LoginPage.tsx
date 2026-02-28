import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Beaker, Mail, Lock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
export function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard/tests');
    }, 1500);
  };
  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <motion.div
            initial={{
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            transition={{
              duration: 0.5
            }}
            className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-xl shadow-lg mb-4">

            <Beaker className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h1
            initial={{
              y: 20,
              opacity: 0
            }}
            animate={{
              y: 0,
              opacity: 1
            }}
            transition={{
              delay: 0.1
            }}
            className="text-3xl font-bold text-slate-900 tracking-tight">

            Welcome back
          </motion.h1>
          <motion.p
            initial={{
              y: 20,
              opacity: 0
            }}
            animate={{
              y: 0,
              opacity: 1
            }}
            transition={{
              delay: 0.2
            }}
            className="text-slate-500 mt-2">

            Sign in to access your testing dashboard
          </motion.p>
        </div>

        <Card className="shadow-xl border-slate-200/60 backdrop-blur-sm">
          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email address"
              type="email"
              placeholder="name@company.com"
              icon={<Mail className="w-5 h-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required />


            <div>
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required />

              <div className="flex justify-end mt-1">
                <a
                  href="#"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700">

                  Forgot password?
                </a>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              isLoading={isLoading}
              rightIcon={!isLoading && <ArrowRight className="w-4 h-4" />}>

              Sign In
            </Button>
          </form>
        </Card>

        <motion.p
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.4
          }}
          className="text-center mt-6 text-sm text-slate-500">

          Don't have an account?{' '}
          <a href="#" className="font-medium text-blue-600 hover:text-blue-700">
            Start a free trial
          </a>
        </motion.p>
      </div>
    </div>);

}