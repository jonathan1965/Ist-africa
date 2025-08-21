"use client";

import { AuthLayout } from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type AuthStep =
  | "initial"
  | "method-selection"
  | "qr-code"
  | "qr-expired"
  | "mobile"
  | "error";

export default function SignInPage() {
  const [currentStep, setCurrentStep] = useState<AuthStep>("initial");
  const [timeLeft, setTimeLeft] = useState(240); // 4 minutes in seconds
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (currentStep === "qr-code") {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setCurrentStep("qr-expired");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [currentStep]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleBack = () => {
    console.log(currentStep);
    switch (currentStep) {
      case "method-selection":
        setCurrentStep("initial");
        break;
      case "qr-code":
      case "mobile":
        setCurrentStep("method-selection");
        break;
      case "qr-expired":
      case "error":
        setCurrentStep("method-selection");
        break;
      default:
        setCurrentStep("initial");
    }
  };

  const refreshQRCode = () => {
    setTimeLeft(240);
    setCurrentStep("qr-code");
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "initial":
        return (
          <div className="text-left">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <h2 className="text-2xl mt-3 font-semibold text-teal-700 mb-6">
              Sign In <br /> Securely with BankID
            </h2>

            <p className="text-slate-500 max-w-sm leading-7 mb-8 text-sm">
              We use BankID for safe and fast identity verification. You'll be
              redirected to the BankID app to complete verification.
            </p>

            <Button
              onClick={() => setCurrentStep("method-selection")}
              className="w-fit bg-teal-700 hover:bg-teal-800 text-white py-3 text-base font-medium"
              size="lg"
            >
              Continue with BankID
            </Button>
          </div>
        );

      case "method-selection":
        return (
          <div className="text-left">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <h1 className="text-2xl mt-3 font-semibold text-teal-700 mb-6">
              Sign In Securely with BankID
            </h1>
            <p className="text-slate-500 max-w-xs leading-7 mb-8 text-sm">
              Choose how you'd like to log in. BankID ensures your identity is
              verified safely.
            </p>
            <div className="space-y-4 max-w-sm">
              <Button
                variant="outline"
                className="w-full p-4 h-auto border hover:border-teal-700 hover:bg-teal-50 bg-transparent"
                onClick={() => setCurrentStep("qr-code")}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center">
                    <div className="w-10 rounded-md  h-10 flex items-center justify-center mr-4 bg-teal-100/40">
                      <QrCode className="w-6 h-6 text-teal-700" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">
                        BankID with QR Code
                      </div>
                      <div className="text-sm text-gray-500">
                        Use the BankID app on your phone
                      </div>
                    </div>
                  </div>
                </div>
              </Button>
              <Button
                variant="outline"
                className="w-full p-4 h-auto border hover:border-teal-700 hover:bg-teal-50 bg-transparent"
                onClick={() => setCurrentStep("mobile")}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center">
                    <div className="w-10 rounded-md h-10 flex items-center justify-center mr-4 bg-teal-100/40">
                      <Smartphone className="w-6 h-6 text-teal-700" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">
                        BankID on Mobile
                      </div>
                      <div className="text-sm text-gray-500">
                        Use your BankID mobile app
                      </div>
                    </div>
                  </div>
                </div>
              </Button>
            </div>
          </div>
        );

      case "qr-code":
        return (
          <div className="text-left max-w-sm">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <h1 className="text-2xl mt-3 font-semibold text-teal-700 mb-6">
              Scan to Sign In
            </h1>
            <p className="text-slate-500 max-w-xs leading-7 mb-8 text-sm">
              Open your BankID app and scan the QR code below to verify your
              identity.
            </p>
            <div className="w-full py-6 h-48 mx-auto mb-6 bg-[#FAFCFC] rounded-lg flex items-center justify-center">
              <img
                className="w-fit border rounded-md overflow-hidden h-full"
                src="/QR Code(2).png"
                alt=""
              />
            </div>
            <p className="text-gray-500 mb-6">
              QR code will expire in{" "}
              <span className="font-mono text-teal-700 font-semibold">
                {formatTime(timeLeft)}
              </span>
            </p>
            <div className="text-center text-gray-500 mb-4">or</div>
            <Button
              variant="outline"
              className="text-teal-700 w-full hover:text-teal-800"
              onClick={() => setCurrentStep("mobile")}
            >
              Continue with mobile bank id
            </Button>
          </div>
        );

      case "qr-expired":
        return (
          <div className="text-left">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <div className="w-16 h-16 mt-5  mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>

            <h1 className="text-xl font-bold text-gray-900 mb-4">
              QR code expired
            </h1>
            <p className="text-gray-600 mb-8">
              Please refresh and try scanning again
            </p>
            <Button
              className="w-full bg-teal-700 hover:bg-teal-800 text-white py-3 text-base font-medium mb-4"
              size="lg"
              onClick={refreshQRCode}
            >
              Refresh QR Code
            </Button>
            <div className="text-center text-gray-500">or</div>
            <Button
              variant="outline"
              className="text-teal-700 w-full hover:text-teal-800 mt-4"
              onClick={() => setCurrentStep("mobile")}
            >
              Continue with mobile bank id
            </Button>
          </div>
        );

      case "mobile":
        return (
          <div className="text-left">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <h1 className="text-2xl mt-5 font-bold text-gray-900 mb-6">
              Sign in with Mobile BankID
            </h1>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Enter your personal number and confirm in the BankID app on your
              phone.
            </p>
            <div className="space-y-6">
              <Input
                type="tel"
                placeholder="Enter your personal number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
              <Button
                className="w-full bg-teal-700 hover:bg-teal-800 text-white py-3 text-base font-medium"
                size="lg"
                disabled={!phoneNumber.trim()}
                onClick={() => {
                  // Simulate authentication attempt that might fail
                  if (Math.random() > 0.7) {
                    setCurrentStep("error");
                  } else {
                    // Success - redirect to dashboard or show success
                    alert("Authentication successful!");
                  }
                }}
              >
                Continue
              </Button>
            </div>
            <div className="text-center text-gray-500 mt-6 mb-4">or</div>
            <Button
              variant="outline"
              className="text-teal-700 w-full hover:text-teal-800"
              onClick={() => setCurrentStep("qr-code")}
            >
              Continue with Qr code
            </Button>
          </div>
        );

      case "error":
        return (
          <div className="text-center">
            <Link to="/">
              <img src="logo.png" alt="" />
            </Link>

            <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Oops! We couldn't sign you in.
            </h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Please check your BankID app or try scanning the QR code again.
            </p>
            <Button
              className="w-full bg-teal-700 hover:bg-teal-800 text-white py-3 text-base font-medium mb-4"
              size="lg"
              onClick={() => setCurrentStep("method-selection")}
            >
              Retry
            </Button>
            <div className="text-center text-gray-500 mb-4">or</div>
            <Button
              variant="ghost"
              className="text-teal-700 hover:text-teal-800"
              onClick={() => setCurrentStep("qr-code")}
            >
              Continue with Qr code
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AuthLayout showBackButton={currentStep !== "initial"} onBack={handleBack}>
      {renderStepContent()}
    </AuthLayout>
  );
}
