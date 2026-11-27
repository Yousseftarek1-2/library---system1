/* Who is logged in. Filled in by app.js before any page is drawn. */
const Session = {
    user: null,
    isAdmin() { return !!this.user && this.user.role === 'ADMIN'; },
};
