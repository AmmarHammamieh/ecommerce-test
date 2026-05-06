import logo from "@/assets/images/logo.webp"

const Footer = () => {
  return (
    <footer className="border-t">
      <div className="mx-auto flex h-23.75 max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col ">
        <a href="#">
          <div className="flex items-center gap-3">
            <img src={logo} width={100} />
          </div>
        </a>
        <div className="flex items-center gap-5 whitespace-nowrap">
          <a
            href="#"
            className="opacity-80 transition-opacity duration-300 hover:opacity-100"
          >
            About
          </a>
          <a
            href="#"
            className="opacity-80 transition-opacity duration-300 hover:opacity-100"
          >
            Features
          </a>
          <a
            href="#"
            className="opacity-80 transition-opacity duration-300 hover:opacity-100"
          >
            Works
          </a>
          <a
            href="#"
            className="opacity-80 transition-opacity duration-300 hover:opacity-100"
          >
            Career
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
