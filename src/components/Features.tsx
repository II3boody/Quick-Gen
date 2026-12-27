import { features } from '../data/home';
import { useI18n } from '../context/LocaleContext';

export default function Features() {
  const { t } = useI18n();
  return (
    <div className="d-grid gap-4" id="featuresContainer">
      {features.map((f) => (
        <div key={f.title} className="card d-flex flex-column align-items-start text-white p-4 gap-4 rad-16">
          <div className="icon d-flex justify-content-center align-items-center"><i className={`fa-solid ${f.icon}`} /></div>
          <div className="info d-flex flex-column gap-3">
            <h2 className="fs-4 fw-bold m-0">{t(f.title)}</h2>
            <p className="m-0">{t(f.description)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
