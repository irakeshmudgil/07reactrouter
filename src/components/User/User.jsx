import { useParams } from "react-router-dom";
function User() {
    const { userId } = useParams();
    return (
        <>
            <h1 className="text-center text-2xl font-bold bg-amber-600">User : {userId}</h1>
        </>
    );
}
export default User;