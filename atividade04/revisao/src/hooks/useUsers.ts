import { useSelector, useDispatch } from "react-redux";
import { addUser, removeUser } from "../store/userSlice";

export const useUsers = () => {
    const users = useSelector((state: any) => state.users.users);
    const dispatch = useDispatch();

    const handleAddUser = (name: string) => {
        dispatch(addUser({ id: users.length + 1, name }));
    };

    const handleRemoveUser = (id: number) => {
        dispatch(removeUser(id));
    };

    return { users, addUser: handleAddUser, removeUser: handleRemoveUser };
};

