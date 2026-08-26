import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
function Github() {
    const data = useLoaderData();
    console.log(data);
    // const [data, setData] = useState([]);
    // useEffect(() => {
    //     fetch('https://api.github.com/users/irakeshmudgil')
    //         .then(response => response.json())
    //         .then(data => {
    //             console.log(data);
    //             setData(data);
    //         });
    // }, []);
    return (
        <div className="bg-black text-white">
            <h1 className="text-3xl font-bold text-center pt-4">Github Followers : {data.followers}</h1>
            <img src={data.avatar_url} alt="avatar" className="rounded-full w-75 mx-auto my-4" />
            <h2 className="text-2xl font-bold text-center">{data.name}</h2>
            <h3 className="text-2xl text-center pb-4">{data.bio}</h3>

        </div>
    );
}
export default Github;

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/irakeshmudgil');
    const data = await response.json();
    return data;
}