export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-800 text-white text-center py-8">
            <div className="container">
                <p>&copy; {currentYear} Muhammad Hafizh Fadhlurrahman. All rights reserved.</p>
            </div>
        </footer>
    );
}
