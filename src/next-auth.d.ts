declare module 'next-auth' {
    interface User {
        id: string,
        name: string,
        email: string,
        mobile: string,
        role: string
    }
}

export { }