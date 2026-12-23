import "./PartnerGrid.css";

function PartnerGrid({ clients }) {
  return (
    <ul className="partner-grid">
      {clients.map((client) => (
        <li className="partner-grid__item" key={client.name}>
          {client.logo && (
            <img
              className={`partner-grid__logo${client.logoBackground === "dark" ? " partner-grid__logo--dark" : ""}`}
              src={client.logo}
              alt=""
              loading="lazy"
            />
          )}
          <span className="partner-grid__name">{client.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default PartnerGrid;
