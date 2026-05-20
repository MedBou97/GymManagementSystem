// systemManager.js — Gym Management Dashboard

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser || currentUser.role !== "manager") {
  window.location.href = "login.html";
}

// ── Tab navigation ────────────────────────────────────────────────
document.querySelectorAll(".tab-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".tab-btn").forEach(function(b) { b.classList.remove("active"); });
    document.querySelectorAll(".tab-content").forEach(function(c) { c.classList.remove("active"); });
    this.classList.add("active");
    document.getElementById("tab-" + this.dataset.tab).classList.add("active");
    var tab = this.dataset.tab;
    if (tab === "members")       renderMembersTable();
    if (tab === "subscribers")   renderSubscribersTable();
    if (tab === "budget")        renderBudget();
    if (tab === "equipment-tab") renderEquipmentOverview();
    if (tab === "feedback-tab")  displayFeedback();
  });
});

// ── Logout ────────────────────────────────────────────────────────
document.getElementById("logout-btn").addEventListener("click", function() {
  if (confirm("Sign Out?")) {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
  }
});

// ── TAB 1: Members ────────────────────────────────────────────────
function renderMembersTable() {
  var users = JSON.parse(localStorage.getItem("users")) || [];
  var tbody = document.getElementById("members-table");
  if (users.length === 0) {
    tbody.innerHTML = "<tr><td colspan='5'>No members registered yet.</td></tr>";
    return;
  }
  tbody.innerHTML = "";
  users.forEach(function(u) {
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + (u.username || "—") + "</td>" +
      "<td>" + (u.email || "—") + "</td>" +
      "<td>" + (u.phone || "—") + "</td>" +
      "<td>" + (u.dob || "—") + "</td>" +
      "<td>" + ((u.balance || 0).toFixed(2)) + " ₺</td>";
    tbody.appendChild(row);
  });
}

// ── TAB 2: Subscribers & Medical Reports ─────────────────────────
function getMedicalStatus(user) {
  var report = user.medicalReport;
  if (!report || !report.issueDate) return "missing";
  var parts = report.expiryDate.split("/").map(Number);
  var expDt = new Date(parts[2], parts[1] - 1, parts[0]);
  var now = new Date();
  if (expDt < now) return "expired";
  var daysLeft = Math.ceil((expDt - now) / (1000 * 60 * 60 * 24));
  if (daysLeft <= 30) return "expiring";
  return "valid";
}

function getSubStatus(user) {
  if (!user.subscription) return "none";
  var parts = user.subscription.endDate.split("/").map(Number);
  var expDt = new Date(parts[2], parts[1] - 1, parts[0]);
  return expDt >= new Date() ? "active" : "expired";
}

function renderSubscribersTable() {
  var users = JSON.parse(localStorage.getItem("users")) || [];
  var tbody = document.getElementById("subscribers-body");
  var medFilter = document.getElementById("medical-filter").value;
  var subFilter = document.getElementById("sub-filter").value;

  var filtered = users.filter(function(u) {
    var ms = getMedicalStatus(u);
    var ss = getSubStatus(u);
    var medOk = medFilter === "all" || ms === medFilter;
    var subOk = subFilter === "all" || ss === subFilter || (subFilter === "none" && ss !== "active");
    return medOk && subOk;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = "<tr><td colspan='7'>No subscribers match the filter.</td></tr>";
    return;
  }

  var medLabels = {
    valid:    '<span class="med-valid">✔ Valid</span>',
    expiring: '<span class="med-expiring">⚠ Expiring Soon</span>',
    expired:  '<span class="med-expired">✕ Expired</span>',
    missing:  '<span class="med-missing">— Missing</span>'
  };

  tbody.innerHTML = "";
  filtered.forEach(function(u) {
    var ms = getMedicalStatus(u);
    var ss = getSubStatus(u);
    var subLabel = u.subscription
      ? u.subscription.packageName + " (" + (ss === "active" ? "Active" : "Expired") + ")"
      : "None";
    var row = document.createElement("tr");
    row.innerHTML =
      "<td>" + u.username + "</td>" +
      "<td>" + u.email + "</td>" +
      "<td>" + subLabel + "</td>" +
      "<td>" + (u.subscription ? u.subscription.endDate : "—") + "</td>" +
      "<td>" + (u.medicalReport ? u.medicalReport.issuedBy : "—") + "</td>" +
      "<td>" + (u.medicalReport ? u.medicalReport.expiryDate : "—") + "</td>" +
      "<td>" + medLabels[ms] + "</td>";
    tbody.appendChild(row);
  });
}

document.getElementById("medical-filter").addEventListener("change", renderSubscribersTable);
document.getElementById("sub-filter").addEventListener("change", renderSubscribersTable);

// ── TAB 3: Budget ─────────────────────────────────────────────────
function renderBudget() {
  // Income = subscription payments only
  var subPayments = JSON.parse(localStorage.getItem("subscriptionPayments")) || [];
  var subRevenue = subPayments.reduce(function(s, p) { return s + p.amount; }, 0);

  // Expenses = equipment maintenance + repair costs (using .records — unified field)
  var equipment = JSON.parse(localStorage.getItem("gymEquipment")) || [];
  var maintCosts = 0, repairCosts = 0;
  equipment.forEach(function(eq) {
    var recs = eq.records || eq.maintenanceHistory || []; // support both field names
    recs.forEach(function(r) {
      if (r.type === "maintenance") maintCosts += (r.cost || 0);
      else repairCosts += (r.cost || 0);
    });
  });

  var totalExpenses = maintCosts + repairCosts;
  var net = subRevenue - totalExpenses;

  document.getElementById("budget-sub-revenue").textContent    = subRevenue.toLocaleString() + " ₺";
  document.getElementById("budget-maint-costs").textContent    = maintCosts.toLocaleString() + " ₺";
  document.getElementById("budget-repair-costs").textContent   = repairCosts.toLocaleString() + " ₺";
  document.getElementById("budget-total-expenses").textContent = totalExpenses.toLocaleString() + " ₺";

  var netEl = document.getElementById("budget-net");
  netEl.textContent = (net >= 0 ? "+" : "") + net.toLocaleString() + " ₺";
  netEl.style.color = net >= 0 ? "#a5d6a7" : "#ef9a9a";

  // Subscription payment log
  var subBody = document.getElementById("sub-payments-body");
  if (subPayments.length === 0) {
    subBody.innerHTML = "<tr><td colspan='7'>No subscription payments yet.</td></tr>";
  } else {
    subBody.innerHTML = "";
    subPayments.slice().reverse().forEach(function(p) {
      var row = document.createElement("tr");
      row.innerHTML =
        "<td>" + p.username + "</td>" +
        "<td>" + p.packageName + "</td>" +
        "<td>" + p.days + (p.timeSlot ? " | " + p.timeSlot : "") + "</td>" +
        "<td>" + p.startDate + "</td>" +
        "<td>" + p.endDate + "</td>" +
        "<td><strong>" + p.amount.toLocaleString() + " ₺</strong></td>" +
        "<td>" + p.paidAt + "</td>";
      subBody.appendChild(row);
    });
  }
}

// ── TAB 4: Equipment Overview ─────────────────────────────────────
function renderEquipmentOverview() {
  var list = JSON.parse(localStorage.getItem("gymEquipment")) || [];
  var container = document.getElementById("equipment-overview");

  if (list.length === 0) {
    container.innerHTML = '<p style="color:#888;">No equipment in inventory yet. <a href="equipment.html">Add equipment →</a></p>';
    return;
  }

  var statusClass = {
    "Operational": "sOp",
    "Under Maintenance": "sMnt",
    "Under Repair": "sRep",
    "Out of Service": "sOut"
  };

  var totalMaint = 0, totalRepair = 0;
  list.forEach(function(eq) {
    var recs = eq.records || eq.maintenanceHistory || [];
    recs.forEach(function(r) {
      if (r.type === "maintenance") totalMaint += (r.cost || 0);
      else totalRepair += (r.cost || 0);
    });
  });

  var html =
    '<p style="color:#555;font-size:0.9rem;margin-bottom:12px;">' +
    list.length + ' items tracked | Maintenance: <strong>' + totalMaint.toLocaleString() + ' ₺</strong>' +
    ' | Repair: <strong>' + totalRepair.toLocaleString() + ' ₺</strong></p>' +
    '<div class="eq-mini-grid">';

  list.forEach(function(eq) {
    var recs = eq.records || eq.maintenanceHistory || [];
    var sc = statusClass[eq.status] || "sOp";
    html +=
      '<div class="eq-mini-card">' +
      '<div class="eq-mini-name">' + eq.name + '</div>' +
      '<div style="font-size:0.78rem;color:#888;margin-bottom:6px;">' + eq.type + ' | ' + eq.serialNumber + '</div>' +
      '<span class="eq-mini-status ' + sc + '">' + eq.status + '</span>' +
      '<div style="font-size:0.78rem;color:#666;margin-top:6px;">' + recs.length + ' records</div>' +
      '</div>';
  });
  html += "</div>";
  container.innerHTML = html;
}

// ── TAB 5: Feedback ───────────────────────────────────────────────
function displayFeedback() {
  var list = document.getElementById("feedback-list");
  var feedbacks = JSON.parse(localStorage.getItem("userFeedback")) || [];
  if (feedbacks.length === 0) {
    list.innerHTML = "<li>No feedback submitted yet.</li>";
    return;
  }
  list.innerHTML = "";
  feedbacks.forEach(function(f) {
    var li = document.createElement("li");
    li.textContent = f;
    list.appendChild(li);
  });
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function() {
  renderMembersTable();
  renderSubscribersTable();
});
