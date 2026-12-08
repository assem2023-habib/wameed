function ServerRow() {
  return (
    <div className="w-srv">
      <span className="w-srv__led" />
      <span className="w-srv__led" />
      <span className="w-srv__bars">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}

export function BackendArt() {
  return (
    <>
      <div className="w-servers">
        <ServerRow />
        <ServerRow />
        <ServerRow />
      </div>
      <span className="w-packet" />
      <span className="w-packet" />
      <span className="w-packet" />
      <span className="w-fchip w-fchip--soft" style={{ top: 46, insetInlineStart: 26 }}>
        200 OK
      </span>
    </>
  );
}

export function DashboardArt() {
  return (
    <div className="w-dash w-float">
      <div className="w-kpis">
        <div className="w-kpi">
          <b>+24%</b>
          <span>USERS</span>
        </div>
        <div className="w-kpi">
          <b>1.2k</b>
          <span>ORDERS</span>
        </div>
        <div className="w-kpi">
          <b>98%</b>
          <span>UPTIME</span>
        </div>
      </div>
      <div className="w-chart">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <svg className="w-spark" viewBox="0 0 240 20" preserveAspectRatio="none">
        <path d="M0 16 C30 4,50 18,80 10 S130 2,160 9 S210 15,240 3" />
      </svg>
    </div>
  );
}
