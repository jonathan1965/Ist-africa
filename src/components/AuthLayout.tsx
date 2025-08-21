import { Link } from "react-router-dom";

export function AuthLayout({ children, showBackButton = false, onBack }: any) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Background image with overlay text */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src="/auth-img.png"
          alt="Students studying together"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-16 left-16 text-white max-w-md">
          <h1 className="text-3xl font-semibold leading-[45px] mb-4">
            Discover The Right Program,
            <br />
            Shape Your Future
          </h1>
          <p className="text-base leading-8 opacity-90">
            Browse And Compare High School Programs, Rank Your Favorites, And
            Send Your Application Online.
          </p>
        </div>
      </div>

      {/* Right side - Authentication forms */}
      <div className="w-full lg:w-1/2 flex flex-col">
        {/* Header with back button */}
        {showBackButton && (
          <div className="p-6">
            <a
              className="text-gray-600 cursor-pointer hover:text-gray-800 font-medium"
              onClick={onBack}
            >
              Back
            </a>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">{children}</div>
        </div>

        {/* Footer */}
        <div className="p-6 flex justify-center space-x-8 text-sm text-gray-500">
          <Link to="/#support" className="hover:text-gray-700">
            Support
          </Link>
          <Link to="/#faq" className="hover:text-gray-700">
            FAQ
          </Link>
          <Link to="/#accessibility" className="hover:text-gray-700">
            Accessibility Options
          </Link>
        </div>
      </div>
    </div>
  );
}
