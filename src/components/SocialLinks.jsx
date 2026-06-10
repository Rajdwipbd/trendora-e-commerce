import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const SocialLinks = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebook size={28} />,
      url: "https://facebook.com",
    },
    {
      name: "GitHub",
      icon: <FaGithub size={28} />,
      url: "https://github.com",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin size={28} />,
      url: "https://linkedin.com",
    },
    {
      name: "Twitter",
      icon: <FaTwitter size={28} />,
      url: "https://twitter.com",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center mb-2">
          Connect With Me
        </h2>

        <p className="text-gray-500 text-center mb-8">
          Follow me on social media platforms
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="group bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-gray-700 group-hover:scale-110 transition">
                {social.icon}
              </div>

              <h3 className="font-semibold text-gray-800">
                {social.name}
              </h3>

              <span className="text-sm text-gray-500">
                Visit Profile
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;