import { BuiltInProviderType, Provider } from "next-auth/providers";
import { ClientSafeProvider, getProviders, LiteralUnion, useSession, signIn } from "next-auth/react";
import { Link } from "../../lib/next/components";
import type { NextPage } from "next";
import { useEffect } from "react";

const SignIn: NextPage<{ providers: any; }> = ({ providers }: { providers: any; }) => {
    const { data: session } = useSession();

    useEffect((): void => {
        if (session?.user) {
            return window.location.replace("/");
        }
    }, [session]);

    return (
        <div className="h-screen w-screen bg-mtxWhite flex flex-col justify-center items-center">
            {Object.values(providers as object).map((provider: any): JSX.Element => (
                <div key={provider.name} className="bg-mtxGray rounded-lg shadow-2xl px-32 py-56 text-mtxWhite flex flex-col justify-center items-center">
                    {!session?.user ? <>
                        <div className="h-24 w-24" style={{
                            backgroundImage: `url(https://cdn.discordapp.com/attachments/414258067870449665/445736475158380544/discord.gif)`,
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}></div>

                        <button onClick={(): Promise<undefined> => signIn(provider.id)} className="text-lg hover:text-indigo-500">
                            Sign in with {provider.name}
                        </button>

                        <Link href="/">
                            <p className="absolute bottom-10 cursor-pointer">Cancel</p>
                        </Link>
                    </> : <>
                        <div className="h-24 w-24" style={{
                            backgroundImage: `url(https://cdn.discordapp.com/attachments/414258067870449665/445736475158380544/discord.gif)`,
                            backgroundSize: "cover",
                            backgroundPosition: "center"
                        }}></div>

                        <p>Redirecting...</p>
                    </>}
                </div>
            ))}
        </div>
    );
};

export async function getServerSideProps(context: any): Promise<{
    props: {
        providers: Record<LiteralUnion<BuiltInProviderType, string>, ClientSafeProvider> | null;
    };
}> {
    const providers: Record<LiteralUnion<BuiltInProviderType, string>, ClientSafeProvider> | null = await getProviders();
    return {
        props: {
            providers
        }
    };
}

export default SignIn;