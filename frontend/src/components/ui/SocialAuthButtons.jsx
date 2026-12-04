import { socialProviders } from "../../data/siteData";

export default function SocialAuthButtons({ action = "Sign up", onSelect }) {
  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {socialProviders.map((provider) => (
        <button
          key={provider.id}
          type="button"
          onClick={() => onSelect?.(provider)}
          title={`${action} with ${provider.label}`}
          aria-label={`${action} with ${provider.label}`}
          className="rounded-lg border border-gray-300 bg-white p-2.5 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:border-gray-700 dark:bg-gray-100 dark:hover:bg-white"
        >
          <img
            src={provider.icon}
            alt=""
            className="block h-5 w-5 object-contain"
          />
        </button>
      ))}
    </div>
  );
}
