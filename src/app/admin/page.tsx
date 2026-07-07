"use client";

import React, { useState } from "react";
import { Shield, Edit3, ClipboardList, CheckCircle2, XCircle, Clock, Key } from "lucide-react";

type Role = "super_admin" | "administrator" | "manager";

interface CMSItem {
  id: string;
  title: string;
  type: "News" | "Event" | "Program";
  createdBy: string;
  status: "draft" | "pending_approval" | "published" | "rejected";
  rejectionNote?: string;
}

export default function AdminDashboard() {
  const [role, setRole] = useState<Role>("manager");
  const [cmsItems, setCmsItems] = useState<CMSItem[]>([
    {
      id: "1",
      title: "AI and Security Lecture: Equipping Next-Gen Leaders at NISS",
      type: "News",
      createdBy: "Manager Yusuf",
      status: "published"
    },
    {
      id: "2",
      title: "Confluence STEM Research Grant Round 3 Allocation",
      type: "Program",
      createdBy: "Manager Fatima",
      status: "pending_approval"
    },
    {
      id: "3",
      title: "Robotics Exhibition & Workshop Lokoja 2026",
      type: "Event",
      createdBy: "Manager Yusuf",
      status: "draft"
    }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState<"News" | "Event" | "Program">("News");
  const [rejectionNotes, setRejectionNotes] = useState<Record<string, string>>({});
  const [selectedRejectId, setSelectedRejectId] = useState<string | null>(null);

  // MFA Flow States
  const [pendingRole, setPendingRole] = useState<Role | null>(null);
  const [mfaCode, setMfaCode] = useState("");
  const [mfaError, setMfaError] = useState(false);
  const [verifiedRoles, setVerifiedRoles] = useState<Record<Role, boolean>>({
    manager: true,
    administrator: false,
    super_admin: false
  });

  const handleRoleChangeRequest = (targetRole: Role) => {
    if (verifiedRoles[targetRole]) {
      setRole(targetRole);
    } else {
      setPendingRole(targetRole);
      setMfaCode("");
      setMfaError(false);
    }
  };

  const handleMfaVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mfaCode === "123456") {
      if (pendingRole) {
        setVerifiedRoles({ ...verifiedRoles, [pendingRole]: true });
        setRole(pendingRole);
        setPendingRole(null);
      }
    } else {
      setMfaError(true);
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newItem: CMSItem = {
      id: String(cmsItems.length + 1),
      title: newTitle.trim(),
      type: newType,
      createdBy: "Current Manager",
      status: "draft"
    };
    setCmsItems([...cmsItems, newItem]);
    setNewTitle("");
  };

  const handleSubmitForReview = (id: string) => {
    setCmsItems(cmsItems.map((item) => item.id === id ? { ...item, status: "pending_approval" } : item));
  };

  const handleApprove = (id: string) => {
    setCmsItems(cmsItems.map((item) => item.id === id ? { ...item, status: "published" } : item));
  };

  const handleReject = (id: string) => {
    const note = rejectionNotes[id] || "Content does not meet editorial guidelines.";
    setCmsItems(cmsItems.map((item) => item.id === id ? { ...item, status: "rejected", rejectionNote: note } : item));
    setSelectedRejectId(null);
  };

  const getStatusBadge = (status: CMSItem["status"]) => {
    switch (status) {
      case "published":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-green-100 text-green-700">
            <CheckCircle2 className="h-3 w-3" /> Published
          </span>
        );
      case "pending_approval":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-700">
            <Clock className="h-3 w-3 animate-pulse" /> Pending
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-100 text-red-700">
            <XCircle className="h-3 w-3" /> Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600">
            <Edit3 className="h-3 w-3" /> Draft
          </span>
        );
    }
  };

  const canCreate = role === "manager" || role === "super_admin";
  const canApprove = role === "administrator" || role === "super_admin";

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">
      {/* Hero */}
      <section className="bg-primary text-white py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">CMS Admin Dashboard</h1>
            <p className="mt-2 text-xs text-slate-300">
              Role-Based Access Control and publication approval workflow.
            </p>
          </div>
          {/* Role Switcher */}
          <div className="p-1 rounded-xl bg-primary border border-white/10 flex items-center gap-1 shrink-0">
            <span className="text-[10px] font-bold text-slate-400 px-3">Role:</span>
            {(["manager", "administrator", "super_admin"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => handleRoleChangeRequest(r)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all uppercase cursor-pointer ${
                  role === r ? "bg-accent text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {r.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white flex-1 relative">
        {/* MFA Modal */}
        {pendingRole && (
          <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl space-y-6">
              <div className="text-center space-y-2">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-full w-fit mx-auto">
                  <Key className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-ink">Two-Factor Authentication</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Enter the 2FA code to switch to <strong className="uppercase">{pendingRole.replace("_", " ")}</strong>.
                </p>
              </div>
              <form onSubmit={handleMfaVerifySubmit} className="space-y-4">
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-semibold text-slate-600">Verification Code</label>
                    <span className="text-[10px] text-accent">Demo Code: 123456</span>
                  </div>
                  <input
                    type="text"
                    required
                    value={mfaCode}
                    onChange={(e) => setMfaCode(e.target.value)}
                    placeholder="Enter 6-digit TOTP key..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center text-sm tracking-widest text-ink focus:border-accent focus:outline-none"
                  />
                  {mfaError && (
                    <p className="text-xs text-red-600 text-center font-semibold mt-1">Invalid passcode. Try again.</p>
                  )}
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="submit" className="flex-1 px-4 py-2 rounded-xl bg-accent hover:bg-blue-mid text-white text-xs font-bold transition-colors cursor-pointer">
                    Verify &amp; Continue
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingRole(null)}
                    className="flex-1 px-4 py-2 rounded-xl bg-slate-100 text-slate-600 hover:text-ink text-xs font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="mx-auto max-w-6xl px-6 space-y-8">
          {/* Permission Summary */}
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 flex flex-wrap gap-4 items-center justify-between text-xs text-ink">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-accent" />
              <span>Current Identity: <strong className="uppercase">{role.replace("_", " ")}</strong></span>
            </div>
            <div className="flex gap-4">
              <span>Create: {canCreate ? "✅" : "❌"}</span>
              <span>Approve: {canApprove ? "✅" : "❌"}</span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Create Form */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold text-ink mb-4 flex items-center gap-2">
                  <Edit3 className="h-4 w-4 text-accent" /> Create Draft Content
                </h3>
                {canCreate ? (
                  <form onSubmit={handleCreate} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase">Content Title</label>
                      <input
                        type="text"
                        required
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g. Kogi Hackathon Launch 2026"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-semibold text-slate-500 uppercase">Content Type</label>
                      <select
                        value={newType}
                        onChange={(e) => setNewType(e.target.value as any)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
                      >
                        <option value="News">News Article</option>
                        <option value="Event">Ecosystem Event</option>
                        <option value="Program">Incubator Program</option>
                      </select>
                    </div>
                    <button type="submit" className="w-full px-4 py-2 rounded-xl bg-accent hover:bg-blue-mid text-white text-xs font-bold transition-colors cursor-pointer">
                      Create Draft
                    </button>
                  </form>
                ) : (
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Access Denied. Only <strong>Manager</strong> or <strong>Super Admin</strong> can create content.
                  </p>
                )}
              </div>
            </div>

            {/* Right: Workflow List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold text-ink mb-6 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-accent" /> Editorial Workflow Items
                </h3>
                <div className="space-y-3">
                  {cmsItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover:border-accent/30 transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 px-2 py-0.5 bg-white rounded">{item.type}</span>
                          {getStatusBadge(item.status)}
                          <span className="text-[9px] text-slate-400">By: {item.createdBy}</span>
                        </div>
                        <h4 className="font-bold text-xs text-ink truncate">{item.title}</h4>
                        {item.rejectionNote && (
                          <p className="text-[10px] text-red-600 bg-red-50 p-2 rounded mt-1">Note: {item.rejectionNote}</p>
                        )}
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {item.status === "draft" && canCreate && (
                          <button
                            onClick={() => handleSubmitForReview(item.id)}
                            className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                          >
                            Submit for Review
                          </button>
                        )}
                        {item.status === "pending_approval" && canApprove && (
                          <>
                            <button
                              onClick={() => handleApprove(item.id)}
                              className="px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-700 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => setSelectedRejectId(item.id)}
                              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 font-bold text-[10px] rounded-lg transition-colors cursor-pointer"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                      {selectedRejectId === item.id && (
                        <div className="w-full mt-2 p-3 rounded-xl border border-red-200 bg-red-50 space-y-2">
                          <input
                            type="text"
                            placeholder="Rejection reason..."
                            onChange={(e) => setRejectionNotes({ ...rejectionNotes, [item.id]: e.target.value })}
                            className="w-full rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs text-ink focus:outline-none"
                          />
                          <div className="flex justify-end gap-2">
                            <button onClick={() => handleReject(item.id)} className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] rounded-lg cursor-pointer">Send</button>
                            <button onClick={() => setSelectedRejectId(null)} className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[10px] rounded-lg cursor-pointer">Cancel</button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
