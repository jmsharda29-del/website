import Breadcrumb from './Breadcrumb';

// Navy title band at the top of every inner page
export default function PageBanner({ title, intro, crumbs = [], children }) {
  return (
    <section className="page-banner">
      <div className="wrap">
        <Breadcrumb items={crumbs.length ? crumbs : [{ label: title }]} />
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </section>
  );
}
