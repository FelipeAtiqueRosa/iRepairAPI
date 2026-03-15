import { Link, Outlet } from "react-router-dom";

export function Layout() {
    return(
        <div>
            <header>
                <div className="flex justify-center bg-emerald-400">
                    <h1 className ="text-6xl font-bold p-15">iRepair</h1>
                </div>

                <nav>
                    <Link to="/">Dashboard</Link>
                    <Link to="/clients">Clientes</Link>
                    <Link to="/service-orders">Service Orders</Link>
                </nav>

            </header>

            <main>
                <Outlet />
            </main>
        </div>
    )
}