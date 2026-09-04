import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    async function loadProfile(authUser) {

        if (!authUser) {
            setProfile(null);
            return;
        }

        const { data, error } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", authUser.id)
            .single();

        if (error) {
            console.error("Profile error:", error);
            setProfile(null);
            return;
        }

        setProfile(data);
    }

    useEffect(() => {

        async function getSession() {

            const {
                data: { session }
            } = await supabase.auth.getSession();

            const authUser = session?.user ?? null;

            setUser(authUser);

            if (authUser) {
                await loadProfile(authUser);
            }

            setLoading(false);
        }

        getSession();


        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange(
            async (_event, session) => {

                const authUser = session?.user ?? null;

                setUser(authUser);

                if (authUser) {
                    await loadProfile(authUser);
                } else {
                    setProfile(null);
                }

                setLoading(false);
            }
        );


        return () => {
            subscription.unsubscribe();
        };

    }, []);


    async function logout() {

        const { error } = await supabase.auth.signOut();

        if (error) {
            console.error("Logout error:", error);
        }
    }


    return (
        <AuthContext.Provider
            value={{
                user,
                profile,
                loading,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {return useContext(AuthContext);}