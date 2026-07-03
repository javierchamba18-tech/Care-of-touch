const { useState, useMemo } = React;
const {
  Layout, Menu, Input, Select, Avatar, Badge, Segmented, Button, Tag, Space,
  Typography, Table, Statistic, Descriptions, Progress, Divider, Tooltip, Empty,
  Alert, ConfigProvider, App: AntApp, Card, Dropdown, Flex
} = antd;
const ic = window.icons || {};
const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

/* ---------- helpers ---------- */
const I = (name, props) => (ic[name] ? React.createElement(ic[name], props) : null);
const usd = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const usd0 = (n) =>
  n == null ? "—" : n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/* ---------- mock data rooted in the real Office Ally / payer files ---------- */
const NAMES = [
  ["ABBOTT", "MARY", "SDP003529"], ["ACOSTA", "REBECA", "SDP10027356"], ["ADAMS", "GEORGE", "SDP000003225303"],
  ["ALBULHA", "ABTISAM", "SDP001208"], ["ALEU", "ALICIA", "SDP005663"], ["ALHASHIMY", "RAJAA", "SDP004936"],
  ["ALI", "SOFIA", "SDP004910"], ["ALKINAN", "AMER", "SDP005829"], ["ALSEE", "RAMZI", "SDP005815"],
  ["ALVARADO", "JOSE", "SDP000002042738"], ["ANWEYA", "BRNADYA", "SDP005522"], ["ARANA ROCHIN", "MARIA", "SDP005486"],
  ["ARCADIA", "ALVARO", "SDP000003161249"], ["ARMENTA", "FRANCISCO", "SDP10058246"], ["ARNS", "DALE", "SDP002729"],
  ["AWAD", "MOHAMAD", "SDP10068749"], ["AYALA", "ANGELA", "SDP006126"], ["BAHENA", "LUCESITA", "SDP000001528941"],
  ["BANKS", "ROBERT", "SDP10059839"], ["BARRERA", "BENJAMIN", "SDP000960"], ["BATISTE", "SHIRLEY", "SDP001482"],
  ["BENGSTON", "JANET", "SDP10025835"], ["BLANTON", "PHILIP", "SDP10067082"], ["BOGART", "BRIAN", "SDP10032779"],
  ["BREWER", "GRACIELA", "SDP10044955"], ["BROUSSARD", "PATRICIA", "SDP10051681"], ["BUCHANAN", "KAREN", "SDP10077866"],
  ["BUENO PEREZ", "EVANGELINA", "SDP005253"], ["CALVILLO", "PETRA", "SDP10069683"], ["CAMACHO", "MARIA", "SDP003290"],
  ["CANO", "SILVIA", "SDP000001551948"], ["CARO", "NATALIA", "SDP000003160834"], ["CASTELLANOS", "GABRIELA", "SDP002416"],
  ["CASTILLO", "CAROLINA", "SDP004736"], ["DELGADO", "OSCAR", "SDP004120"], ["ESPINOZA", "LAURA", "SDP005044"],
];
const DAYS = ["5/4/2026", "5/5/2026", "5/6/2026", "5/7/2026", "5/8/2026", "5/9/2026", "5/10/2026"];

function buildLines(idx, mode) {
  return DAYS.map((d, k) => {
    const big = (idx + k) % 3 === 0;
    const billed = big ? 148 : 111;
    const units = big ? 16 : 12;
    let paid = billed, adj = 0, disp = "45";
    if (mode === "parcial" && k >= 5) { paid = 0; disp = "—"; }
    if (mode === "ajustado") { paid = Math.round(billed * 0.84 * 100) / 100; adj = Math.round((billed - paid) * 100) / 100; }
    if (mode === "pendiente") { paid = 0; adj = 0; disp = "—"; }
    return { key: k, dos: d, cpt: "T1019", mod: big ? "24" : "", billed, contract: billed, units, paid, adjustment: adj, disposition: disp };
  });
}

let CID = 1300;
function makeItem(idx, mode, queue) {
  const n = NAMES[idx % NAMES.length];
  const lines = buildLines(idx, mode);
  const totalCharge = lines.reduce((s, l) => s + l.billed, 0);
  const paid = lines.reduce((s, l) => s + l.paid, 0);
  const adjustment = lines.reduce((s, l) => s + l.adjustment, 0);
  const diff = Math.round((totalCharge - paid - adjustment) * 100) / 100;
  let status, confidence, signals;
  if (mode === "auto") { status = "conciliado"; confidence = "alta"; signals = ["sdp", "dos", "monto"]; }
  else if (mode === "sugerida") { status = "sugerida"; confidence = "alta"; signals = ["sdp", "dos", "monto"]; }
  else if (mode === "parcial") { status = "parcial"; confidence = "media"; signals = ["sdp", "dos"]; }
  else if (mode === "ajustado") { status = "ajustado"; confidence = "alta"; signals = ["sdp", "dos", "ajuste"]; }
  else { status = "pendiente"; confidence = null; signals = ["sdp"]; }
  return {
    id: "C" + (++CID),
    last: n[0], first: n[1], name: n[0] + ", " + n[1], sdp: n[2],
    claim: "Claim: 20260514837" + (CID + 100),
    invoiceQB: "QB 2434", week: "05.10 – 05.04", fromDOS: "5/4/2026",
    lines, totalCharge, paid, adjustment, diff, status, confidence, queue, mode, signals,
  };
}

function buildData() {
  const items = [];
  const revisarModes = ["sugerida", "parcial", "ajustado", "parcial", "sugerida", "parcial", "ajustado", "sugerida", "parcial"];
  revisarModes.forEach((m, i) => items.push(makeItem(i, m, "revisar")));
  for (let i = 0; i < 187; i++) items.push(makeItem(i + 9, "auto", "auto"));
  for (let i = 0; i < 41; i++) items.push(makeItem(i + 4, "pendiente", "pendiente"));
  // pagos sin asignar — pago sin cargo correspondiente
  const orphan = [
    ["MORALES", "JUAN", "SDP009114", 444], ["NGUYEN", "LINH", "SDP009220", 296],
    ["OKAFOR", "CHIDI", "SDP009305", 740], ["PEREZ", "ROSA", "SDP009418", 185], ["QUINN", "SEAN", "SDP009502", 333],
  ];
  orphan.forEach((o, i) => {
    const lines = buildLines(i + 20, "auto").slice(0, 3 + (i % 3));
    const paid = lines.reduce((s, l) => s + l.paid, 0);
    items.push({
      id: "P" + (1000 + i), last: o[0], first: o[1], name: o[0] + ", " + o[1], sdp: o[2],
      claim: "Claim: 20260514900" + (300 + i), invoiceQB: null, week: "05.10 – 05.04", fromDOS: lines[0].dos,
      lines, totalCharge: null, paid, adjustment: 0, diff: null, status: "sinasignar", confidence: "revisar",
      queue: "sinasignar", mode: "sinasignar", signals: ["sdp"],
    });
  });
  return items;
}
const DATA = buildData();
const BY_ID = Object.fromEntries(DATA.map((d) => [d.id, d]));
const TOTAL_FACT = DATA.filter((d) => d.totalCharge != null).reduce((s, d) => s + d.totalCharge, 0);

/* ---------- visual tokens ---------- */
const STATUS_META = {
  conciliado: { color: "green", label: "Conciliado" },
  sugerida: { color: "blue", label: "Sugerida" },
  parcial: { color: "gold", label: "Parcial" },
  ajustado: { color: "cyan", label: "Ajustado" },
  pendiente: { color: "default", label: "Pendiente" },
  sinasignar: { color: "volcano", label: "Sin asignar" },
  confirmada: { color: "green", label: "Confirmada" },
};
const CONF_META = {
  alta: { color: "#16a34a", label: "Alta" },
  media: { color: "#d97706", label: "Media" },
  revisar: { color: "#dc2626", label: "Revisar" },
};
const SIGNAL_LABEL = {
  sdp: "SDP coincide", dos: "DOS dentro de semana", monto: "Monto exacto", ajuste: "Ajuste contractual (45)",
};

/* ---------- left nav ---------- */
function navItems() {
  const mk = (key, icon, label, dis) => ({ key, icon: I(icon), label, disabled: dis });
  return [
    mk("dashboard", "DashboardOutlined", "Dashboard"),
    mk("conciliacion", "SwapOutlined", "Conciliación"),
    { type: "divider" },
    mk("cargos", "FileTextOutlined", "Cargos"),
    mk("pagos", "DollarOutlined", "Pagos"),
    mk("facturas", "ProfileOutlined", "Facturas"),
    mk("pacientes", "TeamOutlined", "Pacientes"),
    { type: "divider" },
    mk("importaciones", "CloudUploadOutlined", "Historial de importaciones"),
  ];
}

/* ---------- list row ---------- */
function QueueRow({ item, active, onClick, eff }) {
  const st = STATUS_META[eff] || STATUS_META[item.status];
  const conf = item.confidence ? CONF_META[item.confidence] : null;
  return (
    <div
      onClick={onClick}
      style={{
        padding: "12px 14px", cursor: "pointer", borderRadius: 10,
        border: "1px solid " + (active ? "#bcd2ff" : "transparent"),
        background: active ? "#f2f6ff" : "transparent", transition: "background .12s",
        display: "flex", flexDirection: "column", gap: 6,
      }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "#f7f8fa"; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
    >
      <Flex justify="space-between" align="center" gap={8}>
        <Text strong style={{ fontSize: 13.5, color: "#0f172a" }} ellipsis>{item.name}</Text>
        <Tag color={st.color} style={{ marginInlineEnd: 0, fontSize: 11 }}>{st.label}</Tag>
      </Flex>
      <Flex justify="space-between" align="center">
        <Text type="secondary" style={{ fontSize: 12, fontFamily: "ui-monospace, monospace" }}>{item.sdp}</Text>
        {conf ? (
          <Flex align="center" gap={5}>
            <span style={{ width: 7, height: 7, borderRadius: 99, background: conf.color, display: "inline-block" }} />
            <Text style={{ fontSize: 11.5, color: conf.color }}>{conf.label}</Text>
          </Flex>
        ) : null}
      </Flex>
      <Flex justify="space-between" align="baseline">
        <Text type="secondary" style={{ fontSize: 12 }}>
          {item.totalCharge != null ? "Cargado " + usd0(item.totalCharge) : "Pago " + usd0(item.paid)}
        </Text>
        {item.diff != null && Math.abs(item.diff) > 0.001 ? (
          <Text style={{ fontSize: 12, color: "#d97706", fontWeight: 600 }}>Δ {usd0(item.diff)}</Text>
        ) : item.totalCharge != null ? (
          <Text style={{ fontSize: 12, color: "#16a34a" }}>{I("CheckCircleFilled")} cuadra</Text>
        ) : (
          <Text style={{ fontSize: 12, color: "#dc2626" }}>sin cargo</Text>
        )}
      </Flex>
    </div>
  );
}

/* ---------- detail: reconciliation evidence ---------- */
function StatBox({ label, value, color, sub }) {
  return (
    <div style={{ flex: 1, padding: "12px 16px", background: "#fafbfc", border: "1px solid #eef1f4", borderRadius: 10 }}>
      <Text type="secondary" style={{ fontSize: 12 }}>{label}</Text>
      <div style={{ fontSize: 22, fontWeight: 650, color: color || "#0f172a", letterSpacing: -0.3, marginTop: 2 }}>{value}</div>
      {sub ? <Text type="secondary" style={{ fontSize: 11.5 }}>{sub}</Text> : null}
    </div>
  );
}

function Detail({ item, eff, onResolve }) {
  const { message, modal } = AntApp.useApp();
  if (!item) return <Empty description="Selecciona un elemento de la cola" style={{ marginTop: 120 }} />;
  const status = eff || item.status;
  const balanced = item.diff != null && Math.abs(item.diff) < 0.001;
  const pctPaid = item.totalCharge ? Math.min(100, Math.round((item.paid / item.totalCharge) * 100)) : 0;
  const pctAdj = item.totalCharge ? Math.round((item.adjustment / item.totalCharge) * 100) : 0;

  const lineCols = [
    { title: "DOS", dataIndex: "dos", width: 96 },
    { title: "CPT", dataIndex: "cpt", width: 70, render: (v, r) => <span>{v}{r.mod ? <Text type="secondary"> ·{r.mod}</Text> : null}</span> },
    { title: "Unid.", dataIndex: "units", width: 64, align: "right" },
    { title: "Facturado", dataIndex: "billed", width: 100, align: "right", render: usd },
    { title: "Pagado", dataIndex: "paid", width: 100, align: "right", render: (v) => <span style={{ color: v > 0 ? "#0f172a" : "#94a3b8" }}>{usd(v)}</span> },
    { title: "Ajuste", dataIndex: "adjustment", width: 92, align: "right", render: (v) => v > 0 ? <Text style={{ color: "#0891b2" }}>{usd(v)}</Text> : <Text type="secondary">—</Text> },
    { title: "Disp.", dataIndex: "disposition", width: 64, align: "center", render: (v) => v === "45" ? <Tooltip title="45 · Cargo excede tarifa contratada"><Tag bordered={false} color="cyan" style={{ marginInlineEnd: 0 }}>45</Tag></Tooltip> : <Text type="secondary">—</Text> },
  ];

  const confirm = (newStatus, msg) => { onResolve(item.id, newStatus); message.success(msg); };
  const askReject = () =>
    modal.confirm({
      title: "Rechazar coincidencia",
      icon: I("ExclamationCircleFilled"),
      content: <span>Se descartará la coincidencia sugerida para <b>{item.name}</b>. El cargo volverá a quedar pendiente.</span>,
      okText: "Rechazar", okButtonProps: { danger: true }, cancelText: "Cancelar",
      onOk: () => { onResolve(item.id, "rechazada"); message.info("Coincidencia rechazada"); },
    });

  /* header */
  const head = (
    <Flex justify="space-between" align="flex-start" style={{ marginBottom: 18 }}>
      <div>
        <Flex align="center" gap={10}>
          <Title level={4} style={{ margin: 0, color: "#0f172a" }}>{item.name}</Title>
          <Tag color={STATUS_META[status].color}>{STATUS_META[status].label}</Tag>
          {item.confidence ? (
            <Flex align="center" gap={5}>
              <span style={{ width: 8, height: 8, borderRadius: 99, background: CONF_META[item.confidence].color }} />
              <Text style={{ fontSize: 12.5, color: CONF_META[item.confidence].color }}>Confianza {CONF_META[item.confidence].label.toLowerCase()}</Text>
            </Flex>
          ) : null}
        </Flex>
        <Space size={16} style={{ marginTop: 8 }}>
          <Text type="secondary" style={{ fontFamily: "ui-monospace, monospace", fontSize: 12.5 }}>{I("IdcardOutlined")} {item.sdp}</Text>
          {item.invoiceQB ? <Text type="secondary" style={{ fontSize: 12.5 }}>{I("ProfileOutlined")} {item.invoiceQB}</Text> : null}
          <Text type="secondary" style={{ fontSize: 12.5 }}>{I("CalendarOutlined")} Semana {item.week}</Text>
        </Space>
      </div>
    </Flex>
  );

  /* unassigned payment */
  if (item.queue === "sinasignar") {
    return (
      <div>
        {head}
        <Alert
          type="warning" showIcon style={{ marginBottom: 16, borderRadius: 10 }}
          message={"No se encontró ningún cargo abierto con SDP " + item.sdp}
          description="El pago llegó sin un cargo correspondiente en las facturas abiertas. Búscalo manualmente o márcalo para investigación."
        />
        <Flex gap={12} style={{ marginBottom: 16 }}>
          <StatBox label="Pago recibido" value={usd(item.paid)} color="#0f172a" sub={item.lines.length + " líneas de servicio"} />
          <StatBox label="Cheque / lote" value="3540" sub="Overview 3540" />
          <StatBox label="Claim" value={item.claim.replace("Claim: ", "")} />
        </Flex>
        <Text strong style={{ fontSize: 13 }}>Líneas del pago</Text>
        <Table style={{ marginTop: 8 }} size="small" columns={lineCols} dataSource={item.lines} pagination={false} bordered={false} />
        <Divider style={{ margin: "18px 0" }} />
        <Space>
          <Button type="primary" icon={I("SearchOutlined")}>Buscar cargo manualmente</Button>
          <Button icon={I("FlagOutlined")}>Marcar para investigación</Button>
        </Space>
      </div>
    );
  }

  /* pending — no payment yet */
  if (status === "pendiente") {
    return (
      <div>
        {head}
        <Flex gap={12} style={{ marginBottom: 16 }}>
          <StatBox label="Cargado" value={usd(item.totalCharge)} />
          <StatBox label="Pagado" value={usd(0)} color="#94a3b8" />
          <StatBox label="Pendiente por cobrar" value={usd(item.totalCharge)} color="#d97706" />
        </Flex>
        <Card size="small" style={{ borderRadius: 10, borderColor: "#eef1f4" }} styles={{ body: { padding: 28 } }}>
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Aún no se reciben pagos de la aseguradora para este cargo." />
        </Card>
        <Divider style={{ margin: "18px 0" }} />
        <Text strong style={{ fontSize: 13 }}>Cargos facturados ({item.lines.length} líneas)</Text>
        <Table style={{ marginTop: 8 }} size="small" columns={lineCols.filter(c => !["paid", "adjustment", "disposition"].includes(c.dataIndex))} dataSource={item.lines} pagination={false} />
      </div>
    );
  }

  /* normal reconciliation */
  const resolved = status === "conciliado" || status === "confirmada";
  let actions;
  if (resolved) {
    actions = (
      <Flex justify="space-between" align="center" style={{ width: "100%" }}>
        <Text style={{ color: "#16a34a" }}>{I("CheckCircleFilled")} {item.mode === "auto" ? "Conciliado automáticamente" : "Conciliación confirmada"}</Text>
        <Button type="text" size="small" icon={I("UndoOutlined")} onClick={() => onResolve(item.id, "__undo")}>Deshacer</Button>
      </Flex>
    );
  } else if (status === "sugerida") {
    actions = (
      <Space>
        <Button type="primary" icon={I("CheckOutlined")} onClick={() => confirm("confirmada", "Conciliación confirmada — " + item.name)}>Confirmar conciliación</Button>
        <Button icon={I("CloseOutlined")} onClick={askReject}>Rechazar</Button>
        <Button type="text" icon={I("ProfileOutlined")}>Ver factura</Button>
      </Space>
    );
  } else if (status === "parcial") {
    actions = (
      <Space>
        <Button type="primary" icon={I("CheckOutlined")} onClick={() => confirm("confirmada", "Pago parcial registrado — " + item.name)}>Confirmar pago parcial</Button>
        <Button icon={I("ScissorOutlined")} onClick={() => confirm("confirmada", "Diferencia marcada como ajuste — " + item.name)}>Marcar diferencia como ajuste</Button>
        <Button icon={I("CloseOutlined")} onClick={askReject}>Rechazar</Button>
      </Space>
    );
  } else if (status === "ajustado") {
    actions = (
      <Space>
        <Button type="primary" icon={I("CheckOutlined")} onClick={() => confirm("confirmada", "Ajuste contractual confirmado — " + item.name)}>Confirmar ajuste contractual</Button>
        <Button icon={I("CloseOutlined")} onClick={askReject}>Rechazar</Button>
      </Space>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ flex: 1, overflow: "auto", paddingRight: 4 }}>
        {head}

        {/* balance summary */}
        <Flex gap={12} style={{ marginBottom: 14 }}>
          <StatBox label="Cargado (Office Ally)" value={usd(item.totalCharge)} />
          <StatBox label="Pagado (aseguradora)" value={usd(item.paid)} color="#16a34a" />
          <StatBox label="Ajuste contractual" value={usd(item.adjustment)} color={item.adjustment > 0 ? "#0891b2" : "#94a3b8"} />
          <StatBox label="Diferencia" value={usd(item.diff)} color={balanced ? "#16a34a" : "#d97706"} sub={balanced ? "Cuadra" : "Requiere atención"} />
        </Flex>

        <div style={{ marginBottom: 18 }}>
          <Progress
            percent={pctPaid + pctAdj} success={{ percent: pctPaid }} showInfo={false}
            strokeColor="#0891b2" trailColor="#fef3c7" size={{ height: 8 }}
          />
          <Flex justify="space-between" style={{ marginTop: 6 }}>
            <Text type="secondary" style={{ fontSize: 12 }}>Pagado {pctPaid}% · Ajuste {pctAdj}% · Pendiente {Math.max(0, 100 - pctPaid - pctAdj)}%</Text>
            <Text type="secondary" style={{ fontSize: 12 }}>{item.lines.length} líneas de servicio</Text>
          </Flex>
        </div>

        {/* matched signals */}
        <div style={{ marginBottom: 16 }}>
          <Text type="secondary" style={{ fontSize: 12, marginRight: 8 }}>Evidencia detectada:</Text>
          <Space size={6} wrap>
            {(item.signals || []).map((s) => (
              <Tag key={s} icon={I("CheckOutlined")} color="success" bordered={false} style={{ borderRadius: 6 }}>{SIGNAL_LABEL[s]}</Tag>
            ))}
            {!balanced ? <Tag icon={I("WarningOutlined")} color="warning" bordered={false} style={{ borderRadius: 6 }}>Monto no cuadra</Tag> : null}
          </Space>
        </div>

        {/* side by side */}
        <Flex align="center" gap={8} style={{ marginBottom: 8 }}>
          <Text strong style={{ fontSize: 13 }}>Cargo de Office Ally</Text>
          {I("SwapOutlined", { style: { color: "#94a3b8" } })}
          <Text strong style={{ fontSize: 13 }}>Líneas de pago de la aseguradora</Text>
        </Flex>
        <Table size="small" columns={lineCols} dataSource={item.lines} pagination={false}
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row style={{ background: "#fafbfc" }}>
                <Table.Summary.Cell index={0} colSpan={3}><Text strong>Total</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={3} align="right"><Text strong>{usd(item.totalCharge)}</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={4} align="right"><Text strong style={{ color: "#16a34a" }}>{usd(item.paid)}</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={5} align="right"><Text strong style={{ color: "#0891b2" }}>{usd(item.adjustment)}</Text></Table.Summary.Cell>
                <Table.Summary.Cell index={6} />
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </div>

      {/* sticky action footer */}
      <div style={{ borderTop: "1px solid #eef1f4", paddingTop: 16, marginTop: 16 }}>{actions}</div>
    </div>
  );
}

/* ---------- main workspace ---------- */
function Workspace() {
  const { message } = AntApp.useApp();
  const [nav, setNav] = useState("conciliacion");
  const [filter, setFilter] = useState("revisar");
  const [q, setQ] = useState("");
  const [week, setWeek] = useState("05.10 – 05.04");
  const [resolved, setResolved] = useState({});
  const [selId, setSelId] = useState(null);

  const eff = (id) => {
    const r = resolved[id];
    if (r === "rechazada") return "pendiente";
    if (r === "confirmada") return "confirmada";
    return BY_ID[id].status;
  };

  const lists = useMemo(() => {
    const inQueue = (d, queue) => {
      const r = resolved[d.id];
      if (queue === "revisar") return d.queue === "revisar" && !r;
      if (queue === "auto") return d.queue === "auto" || (d.queue === "revisar" && r === "confirmada");
      return d.queue === queue;
    };
    const make = (queue) =>
      DATA.filter((d) => inQueue(d, queue))
        .filter((d) => !q || d.name.toLowerCase().includes(q.toLowerCase()) || d.sdp.toLowerCase().includes(q.toLowerCase()));
    return { revisar: make("revisar"), auto: make("auto"), sinasignar: make("sinasignar"), pendiente: make("pendiente") };
  }, [resolved, q]);

  const counts = {
    revisar: lists.revisar.length, auto: lists.auto.length,
    sinasignar: lists.sinasignar.length, pendiente: lists.pendiente.length,
  };
  const activeList = lists[filter];
  const selected = selId && BY_ID[selId] ? BY_ID[selId] : activeList[0];
  const selectedId = selected ? selected.id : null;

  const onResolve = (id, newStatus) => {
    setResolved((prev) => {
      const next = { ...prev };
      if (newStatus === "__undo") delete next[id];
      else next[id] = newStatus;
      return next;
    });
    if (newStatus === "confirmada" || newStatus === "rechazada") {
      const idx = activeList.findIndex((x) => x.id === id);
      const nextItem = activeList[idx + 1] || activeList[idx - 1];
      setSelId(nextItem ? nextItem.id : null);
    }
  };

  const highConf = lists.revisar.filter((d) => d.status === "sugerida" && d.confidence === "alta");
  const bulkConfirm = () => {
    setResolved((prev) => {
      const next = { ...prev };
      highConf.forEach((d) => (next[d.id] = "confirmada"));
      return next;
    });
    message.success(highConf.length + " conciliaciones de alta confianza confirmadas");
    setSelId(null);
  };

  const segOptions = [
    { value: "revisar", label: <SegLabel text="Por revisar" n={counts.revisar} tone="#d97706" /> },
    { value: "auto", label: <SegLabel text="Auto-conciliadas" n={counts.auto} tone="#16a34a" /> },
    { value: "sinasignar", label: <SegLabel text="Pagos sin asignar" n={counts.sinasignar} tone="#dc2626" /> },
    { value: "pendiente", label: <SegLabel text="Pendientes" n={counts.pendiente} tone="#64748b" /> },
  ];

  const conciliado = DATA.filter((d) => eff(d.id) === "confirmada" || d.status === "conciliado").reduce((s, d) => s + (d.paid || 0), 0);

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider width={240} theme="light" style={{ borderRight: "1px solid #eef1f4" }}>
        <div style={{ padding: "20px 20px 14px", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 15 }}>R</div>
          <div style={{ lineHeight: 1.1 }}>
            <div style={{ fontWeight: 650, fontSize: 14.5, color: "#0f172a" }}>Reconcilia</div>
            <div style={{ fontSize: 11.5, color: "#94a3b8" }}>Cuentas por cobrar</div>
          </div>
        </div>
        <Menu mode="inline" selectedKeys={[nav]} onClick={(e) => setNav(e.key)} items={navItems()} style={{ borderInlineEnd: "none", padding: "0 8px" }} />
      </Sider>

      <Layout>
        <Header style={{ padding: "0 24px", borderBottom: "1px solid #eef1f4", display: "flex", alignItems: "center", gap: 16, height: 60 }}>
          <div style={{ flex: 1 }}>
            <Input allowClear value={q} onChange={(e) => setQ(e.target.value)} prefix={I("SearchOutlined", { style: { color: "#94a3b8" } })}
              placeholder="Buscar paciente, SDP, factura o cheque…" variant="filled" style={{ maxWidth: 420 }} />
          </div>
          <Select value={week} onChange={setWeek} variant="filled" style={{ width: 190 }}
            options={[{ value: "05.10 – 05.04", label: "Semana 05.10 – 05.04" }, { value: "05.03 – 04.27", label: "Semana 05.03 – 04.27" }, { value: "04.26 – 04.20", label: "Semana 04.26 – 04.20" }, { value: "all", label: "Todas las semanas" }]}
            suffixIcon={I("CalendarOutlined")} />
          <Badge dot><Button type="text" icon={I("BellOutlined")} /></Badge>
          <Avatar style={{ background: "#e0e7ff", color: "#2563eb", fontWeight: 600 }} size={32}>AM</Avatar>
        </Header>

        <Content style={{ padding: 24, overflow: "auto" }}>
          {nav !== "conciliacion" ? (
            <Card style={{ borderRadius: 12, borderColor: "#eef1f4" }}>
              <Empty description={<span>Módulo <b>{navItems().find((i) => i.key === nav)?.label}</b> — en diseño. Estamos construyendo el Workspace de Conciliación primero.</span>} />
            </Card>
          ) : (
            <>
              {/* context header */}
              <Flex justify="space-between" align="flex-start" style={{ marginBottom: 16 }} wrap gap={12}>
                <div>
                  <Title level={3} style={{ margin: 0, color: "#0f172a" }}>Conciliación</Title>
                  <Text type="secondary">Confirma las coincidencias que el sistema detectó entre cargos facturados y pagos recibidos.</Text>
                </div>
                <Flex gap={10}>
                  <MiniStat label="Facturado" value={usd0(TOTAL_FACT)} />
                  <MiniStat label="Conciliado" value={usd0(conciliado)} tone="#16a34a" />
                  <MiniStat label="Por revisar" value={counts.revisar} tone="#d97706" />
                  <MiniStat label="Sin asignar" value={counts.sinasignar} tone="#dc2626" />
                </Flex>
              </Flex>

              {/* toolbar */}
              <Flex justify="space-between" align="center" style={{ marginBottom: 16 }} wrap gap={12}>
                <Segmented value={filter} onChange={(v) => { setFilter(v); setSelId(null); }} options={segOptions} size="large" />
                {filter === "revisar" && highConf.length > 0 ? (
                  <Button type="primary" icon={I("ThunderboltFilled")} onClick={bulkConfirm}>
                    Confirmar {highConf.length} de alta confianza
                  </Button>
                ) : null}
              </Flex>

              {/* master-detail */}
              <Flex gap={16} align="stretch" style={{ height: "calc(100vh - 250px)", minWidth: 940 }}>
                <Card
                  style={{ width: 340, flex: "none", borderRadius: 12, borderColor: "#eef1f4", display: "flex", flexDirection: "column" }}
                  styles={{ body: { padding: 8, overflow: "auto", flex: 1 } }}
                >
                  {activeList.length === 0 ? (
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nada por aquí" style={{ marginTop: 80 }} />
                  ) : (
                    activeList.slice(0, 60).map((it) => (
                      <QueueRow key={it.id} item={it} eff={eff(it.id)} active={it.id === selectedId} onClick={() => setSelId(it.id)} />
                    ))
                  )}
                </Card>

                <Card style={{ flex: 1, borderRadius: 12, borderColor: "#eef1f4", overflow: "hidden" }} styles={{ body: { padding: 24, height: "100%" } }}>
                  <Detail item={selected} eff={selected ? eff(selected.id) : null} onResolve={onResolve} />
                </Card>
              </Flex>
            </>
          )}
        </Content>
      </Layout>
    </Layout>
  );
}

function SegLabel({ text, n, tone }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "2px 2px" }}>
      {text}
      <span style={{ minWidth: 20, height: 18, padding: "0 6px", borderRadius: 9, background: tone + "1a", color: tone, fontSize: 11.5, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{n}</span>
    </span>
  );
}
function MiniStat({ label, value, tone }) {
  return (
    <div style={{ padding: "8px 16px", background: "#fff", border: "1px solid #eef1f4", borderRadius: 10, minWidth: 96 }}>
      <div style={{ fontSize: 11.5, color: "#94a3b8" }}>{label}</div>
      <div style={{ fontSize: 17, fontWeight: 650, color: tone || "#0f172a", letterSpacing: -0.2 }}>{value}</div>
    </div>
  );
}

const THEME = {
  token: {
    colorPrimary: "#2563eb", borderRadius: 8, fontSize: 14,
    colorTextHeading: "#0f172a", colorBgLayout: "#f6f7f9",
    fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
  },
  components: {
    Layout: { siderBg: "#ffffff", headerBg: "#ffffff", bodyBg: "#f6f7f9" },
    Menu: { itemSelectedBg: "#eff4ff", itemSelectedColor: "#2563eb", itemBorderRadius: 8, itemHeight: 40, itemMarginInline: 0 },
    Table: { headerBg: "#fafbfc", headerColor: "#64748b", borderColor: "#eef1f4", cellPaddingBlockSM: 8 },
    Card: { boxShadow: "0 1px 2px rgba(15,23,42,.04)" },
  },
};

function Root() {
  return (
    <ConfigProvider theme={THEME}>
      <AntApp>
        <Workspace />
      </AntApp>
    </ConfigProvider>
  );
}
window.WorkspaceApp = Root;
