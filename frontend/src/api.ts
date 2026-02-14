const BASE_URL = "";

export const api = {
    register : async(email: string, password :string)=> {
        const res = await fetch(`${BASE_URL}/register`,{
            method : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({email, password})
        })

        if(!res.ok){
            const text = await res.text();
            throw new Error(text);
        }

        return res.text()

    },

    login : async(email : string, password : string)=> {
        const res = await fetch(`${BASE_URL}/login`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        })
        
        if (!res.ok) {
            const text = await res.text();
            throw new Error(text);
    }

    return res.json();
    },

    getProtectedData: async () => {
        const token = localStorage.getItem("token");
        const res = await fetch(`${BASE_URL}/protected`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return res.text();
  },
}