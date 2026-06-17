export interface Props {
  title: string;
  message: string;
}

export default function Failed({ title, message }: Props) {

  return <div className="dialog">
    <div className="dialog-content">
      <div className="dialog-header">
        <div className="header-title">{title}</div>
      </div>
      <div className="dialog-section center">
        <div className="ico-failed">
        </div>
        <div className="dialog-section center">
          <p>{message}</p>
        </div>
        <div className="dialog-section center">
          <div className="dialog-col">
          </div>
        </div>
      </div>
    </div>
  </div>;
}
