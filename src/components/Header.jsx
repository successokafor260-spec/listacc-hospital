import { Link } from "react-router-dom";
import Button from "../common/Button";


const Header = () => {

    const links = [{ name: "Home", to: "/" }, { name: "Blogs", to: "/blogs" }, { name: "About", to: "/about" }, { name: "Newblog", to: "/newblog" }];
    return (
        <header className="bg-white flex items-center justify-between px-6 py-4" >
            <div className="text-xl font-bold">
                DULMSX
            </div>
            <nav className="flex items-center gap-6">
                {links.map((link) => (
                    <Link to={link.to}
                        key={link.name}
                        className="text-gray-700 hover:text-black">
                        {link.name}
                    </Link>
                ))}

                <Link to="/login">
                    <Button name="Login" />
                </Link>
                <Button name="Get Started" />
            </nav>
        </header >


    );
};
export default Header;