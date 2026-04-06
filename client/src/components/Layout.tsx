import { Link, Outlet } from "react-router-dom";

export function Layout() {
    return(
        <div>
            <header>
                <div className="flex justify-center bg-emerald-400">
                    <h1 className ="text-6xl font-bold p-15">iRepair</h1>
                </div>

                <nav className="flex justify-center gap-10 p-10 bg-emerald-700">
                    <Link to="/" className="text-2xl font-bold">Dashboard</Link>
                    <Link to="/clients" className="text-2xl font-bold">Clientes</Link>
                    <Link to="/service-orders" className="text-2xl font-bold">Service Orders</Link>
                </nav>

            </header>

            <main>
                <Outlet />
            </main>
        </div>
    )
}