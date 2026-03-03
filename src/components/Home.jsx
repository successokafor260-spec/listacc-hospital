import Header from "./Header";
import BlogList from "./BlogList";
import baseUrl from "../common/baseUrl";
import { useFetch } from "../hooks/useFetch";
import { data } from "react-router-dom";

const Home = () => {

    const Url = `${baseUrl}/posts`;
    const { data, loading, error } = useFetch(Url);

    const message = "Blogs for.."




    // const Home = () => {

    //     const message = "Hello World........"


    // //     const blogs = [
    // //         {
    // //             id: 1,
    // //             title: "How to Cook Authentic Egusi Soup (Step-by-Step)",
    // //             body:
    // //                 "Egusi soup is one of the most popular dishes in Nigeria. In this guide, you’ll learn how to prepare a rich and flavorful pot of egusi using ground melon seeds, palm oil, assorted meats, and leafy vegetables. This recipe is beginner-friendly and perfect for family meals.",
    // //             author: "Makori",
    // //         },
    // //         {
    // //             id: 2,
    // //             title: "5 Common Mistakes People Make When Cooking Egusi",
    // //             body:
    // //                 "Many people struggle with watery or oily egusi soup. In this post, we highlight the most common mistakes—such as overheating palm oil or adding too much water—and show you how to fix them for a perfectly balanced soup every time.",
    // //             author: "Sanza",
    // //         },
    // //         {
    // //             id: 3,
    // //             title: "Egusi Soup vs Ogbono Soup: What’s the Difference?",
    // //             body:
    // //                 "Egusi and ogbono soups are both Nigerian favorites, but they are very different in taste and texture. This article breaks down their ingredients, cooking methods, and which one pairs best with popular swallows like pounded yam and fufu.",
    // //             author: "Derti Beril",
    // //         },
    // //         {
    // //             id: 4,
    // //             title: "How to Cook Egusi Soup on a Budget",
    // //             body:
    // //                 "You don’t need expensive ingredients to cook delicious egusi soup. This guide shows affordable substitutes for meats and fish while still keeping the taste rich and satisfying. Perfect for students and large families.",
    // //             author: "Nel Frac",
    // //         },
    // //         {
    // //             id: 5,
    // //             title: "Best Swallow to Eat with Egusi Soup",
    // //             body:
    // //                 "Egusi soup can be enjoyed with many types of swallow, including pounded yam, eba, semovita, and fufu. In this article, we explore the best combinations and why each one works so well with egusi soup.",
    // //             author: "Bofter Vance",
    // //         },
    // //     ];
    // //     return (
    // //         <div>

    // //             <h1 >{message}</h1>
    // //             <BlogList blogs={blogs} />


    // //         </div>
    // //     );
    // // }

    // export default Home;
    return (<div>
        <h1>{message}</h1>

        {loading && <p>Loading data...</p>}
        {error && <p>{error}</p>}
        {
            data && <BlogList posts={data} />
        }

    </div>);
}

export default Home;
