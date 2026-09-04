export default function ProfileCard({ data, info }) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        <img src="/athulsmenon.jpg" alt={data?.name || 'Athul Menon'} />
      </div>
      <div className="profile-info">
        <h1 className="profile-name">{data?.name}</h1>
        <div className="profile-handle">{data?.handle}</div>
        <div className="profile-status">
          <span className="status-dot" />
          {data?.status}
        </div>
        <p className="profile-bio">{data?.bio}</p>
        {info && (
          <div className="info-list">
            {info.map((item, i) => (
              <div key={i} className="info-item">
                <span className="info-key">{item.key}</span>
                <span className="info-val" dangerouslySetInnerHTML={{ __html: item.val }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
