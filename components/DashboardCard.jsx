export default function DashboardCard({ title, value, icon }) {
    return (
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">{title}</p>
                    <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
                </div>

                <div className="text-3xl">{icon}</div>
            </div>
        </div>
    );
}