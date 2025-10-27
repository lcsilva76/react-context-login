import { createContext, useEffect, useState } from "react";

type User = {   email: string;  password: string; };

type AuthContextType = {
  user: User | null;
  signed: boolean;
  signin: (email: string, password: string) => string | void;
  signup: (email: string, password: string) => string | void;
  signout: () => void;
};

type AuthProviderProps = {
  children: React.ReactNode;
};

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const userToken = localStorage.getItem("user_token");
    const usersStorage = localStorage.getItem("users_bd");

    if (userToken && usersStorage) {
      const users: User[] = JSON.parse(usersStorage);
      const tokenData = JSON.parse(userToken);
      const hasUser = users.find((u) => u.email === tokenData.email);

      if (hasUser) setUser(hasUser);
    }
  }, []);

  const signin = (email: string, password: string): string | void => {
    const usersStorage = JSON.parse(localStorage.getItem("users_bd") || "[]") as User[];
    const hasUser = usersStorage.find((user) => user.email === email);

    if (hasUser) {
      if (hasUser.password === password) {
        const token = Math.random().toString(36).substring(2);
        localStorage.setItem("user_token", JSON.stringify({ email, token }));
        setUser({ email, password });
        return;
      } else {
        return "E-mail ou senha incorretos";
      }
    } else {
      return "Usuário não cadastrado";
    }
  };

  const signup = (email: string, password: string): string | void => {

    const usersStorage = JSON.parse(localStorage.getItem("users_bd") || "[]") as User[];

    const hasUser = usersStorage.find((user) => user.email === email);

    if (hasUser) {
      return "Já tem uma conta com esse E-mail";
    }

    const newUser = [...usersStorage, { email, password }];
    localStorage.setItem("users_bd", JSON.stringify(newUser));
  };

  const signout = (): void => {
    setUser(null);
    localStorage.removeItem("user_token");
  };

  return (
    <AuthContext.Provider value={{ user, signed: !!user, signin, signup, signout }}>
      {children}
    </AuthContext.Provider>
  );
};
