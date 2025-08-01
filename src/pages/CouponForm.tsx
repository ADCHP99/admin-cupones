import { useState } from "react";

function CouponForm() {
    const [formData, setFormData] = useState({
        title: "",
        info: "",
        startDate: "",
        endDate: "",
        status: "active",
    });

    const handleChange = (e: { target: { name: any; value: any; }; }) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();
        console.log("Cupón creado:", formData);
        alert("Cupón registrado (Pruebas)");
    };

    return (
        <>
            <div className="max-w-2xl mx-auto mt-10 bg-[#124F26] shadow-lg rounded-xl p-6">
                <h2 className="text-2xl font-bold mb-4 text-white">Configuración de Cupón</h2>
                <form className="space-y-4" onSubmit={handleSubmit}>

                    <div>
                        <label className="block font-medium text-white">Título del cupón</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                            placeholder="Ej: 10% de descuento"
                            required
                        />
                    </div>

                    <div>
                        <label className="block font-medium text-white">Información del cupón</label>
                        <textarea
                            name="info"
                            value={formData.info}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                            placeholder="Ej: Válido solo para compras mayores a $50"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block font-medium text-white">Fecha inicio</label>
                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                            />
                        </div>
                        <div>
                            <label className="block font-medium text-white">Fecha fin</label>
                            <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block font-medium text-white">Estado</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full mt-1 p-2 border rounded-lg focus:ring focus:ring-indigo-200"
                        >
                            <option value="active">Activo</option>
                            <option value="inactive">Inactivo</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
                    >
                        Guardar cupón
                    </button>
                </form>
            </div>
        </>
    );
}

export default CouponForm;
