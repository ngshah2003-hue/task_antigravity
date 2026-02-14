export const getAuth = () => {
    return localStorage.getItem('token');
};

export const useAuth = () => {
    const saveAuth = (token: string | undefined) => {
        if (token) localStorage.setItem('token', token);
        else localStorage.removeItem('token');
    };

    const currentUser = {
        _id: localStorage.getItem('userId')
    };

    const saveCurrentUser = (user: any) => {
        if (user?._id) localStorage.setItem('userId', user._id);
        else localStorage.removeItem('userId');
    };

    return { getAuth, saveAuth, currentUser, saveCurrentUser };
};
