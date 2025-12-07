'use client';

import { useEffect, useState } from "react";
import { getToken, logoutUser } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

interface Position {
  position_id?: number;
  position_code: string;
  position_name: string;
  user_id: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const token = getToken();
  const API_BASE = "https://nestjs-9egv.onrender.com";

  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({ position_code: "", position_name: "", user_id: 0 });
  const [editId, setEditId] = useState<number | null>(null);

  async function fetchPositions() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/positions`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch positions");
      const data = await res.json();
      setPositions(data);
    } catch (e: any) {
      setError(e.message || "Error fetching positions");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!token) router.push("/login");
    else {
      setForm((prev) => ({ ...prev, user_id: 2 }));
      fetchPositions();
    }
  }, [token]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.position_code || !form.position_name) return setError("Please fill all fields");

    const url = editId ? `${API_BASE}/positions/${editId}` : `${API_BASE}/positions`;
    const method = editId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Failed to save position");

      setForm({ position_code: "", position_name: "", user_id: 2 });
      setEditId(null);
      fetchPositions();
      setError(null);
    } catch (e: any) {
      console.error("SAVE ERROR:", e);
      setError(e.message || "Failed to save position");
    }
  }

  function handleEdit(position: Position) {
    setEditId(position.position_id || null);
    setForm({ position_code: position.position_code, position_name: position.position_name, user_id: position.user_id });
  }

  async function handleDelete(id?: number) {
    if (!id || !confirm("Delete this position?")) return;
    try {
      const res = await fetch(`${API_BASE}/positions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete position");
      fetchPositions();
    } catch (e: any) {
      setError(e.message || "Error deleting position");
    }
  }

  function handleCancel() {
    setEditId(null);
    setForm({ position_code: "", position_name: "", user_id: 2 });
  }

  function handleLogout() {
    logoutUser();
    router.push("/login");
  }

  return (
    <Card className="max-w-5xl mx-auto p-8 bg-[#fdfcf8] shadow-xl shadow-[#4a2c16]/70 text-[#3b2a1c]">
      <CardContent>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Positions Dashboard</h1>
          <Button className="bg-red-600 hover:bg-red-700 text-white" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          <input
            type="text"
            placeholder="Position Code"
            value={form.position_code}
            onChange={(e) => setForm({ ...form, position_code: e.target.value })}
            className="p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Position Name"
            value={form.position_name}
            onChange={(e) => setForm({ ...form, position_name: e.target.value })}
            className="p-2 border rounded"
          />
          <div className="flex gap-2 col-span-full">
            <Button className="bg-[#3b2a1c] hover:bg-[#4a2c16] text-white">{editId ? "Update" : "Create"}</Button>
            {editId && <Button className="bg-gray-500 hover:bg-gray-600 text-white" onClick={handleCancel}>Cancel</Button>}
          </div>
        </form>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <Table>
          <TableHeader className="bg-[#a5815a]">
            <TableRow>
              <TableHead className="text-white">Code</TableHead>
              <TableHead className="text-white">Name</TableHead>
              <TableHead className="text-white text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-6">Loading...</TableCell>
              </TableRow>
            ) : positions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-6">No positions yet.</TableCell>
              </TableRow>
            ) : (
              positions.map((pos) => (
                <TableRow key={pos.position_id}>
                  <TableCell>{pos.position_code}</TableCell>
                  <TableCell>{pos.position_name}</TableCell>
                  <TableCell className="flex justify-center gap-2">
                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-white px-3" onClick={() => handleEdit(pos)}>Edit</Button>
                    <Button className="bg-red-600 hover:bg-red-700 text-white px-3" onClick={() => handleDelete(pos.position_id)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
