import { useMemo, useState } from "react";
import Reveal from "./Reveal.jsx";
import {
  trailerSizes,
  trailerTypes,
  equipmentCatalog,
  wrapPackages,
  additionalOptions,
  stepFlow,
} from "../data/builder.js";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const STEP_CONFIG = {
  size: {
    stepNumber: "Paso 01",
    title: "Selecciona el tamaño",
    copy: "Elige la plataforma certificada que mejor se adapte a tu operación. Todas cumplen normas DOT y NSF.",
  },
  type: {
    stepNumber: "Paso 02",
    title: "Selecciona el tipo de trailer",
    copy: "Define si tu modelo requiere cocina caliente o un setup frío para bebidas y postres.",
  },
  equipment: {
    stepNumber: "Paso 03",
    title: "Configura el equipamiento",
    copy: "Agrega los equipos comerciales que necesitas por categoría. Todos son grado industrial con garantía Panamerican.",
  },
  wrap: {
    stepNumber: "Paso 04",
    title: "Define el branding exterior",
    copy: "Selecciona el nivel de cobertura y acabados visuales para convertir el trailer en un medio de alto impacto.",
  },
  addons: {
    stepNumber: "Paso 05",
    title: "Suma extras inteligentes",
    copy: "Integra tecnología, seguridad y soporte operativo para un lanzamiento sin fricción.",
  },
  summary: {
    stepNumber: "Paso 06",
    title: "Resumen del build",
    copy: "Revisa la inversión estimada y decide si quieres reservar o solicitar financiamiento.",
  },
};

const initialEquipmentState = equipmentCatalog.reduce((acc, category) => {
  category.items.forEach((item) => {
    const baseQty = Math.max(item.defaultQty ?? 0, item.min ?? 0);
    acc[item.id] = baseQty;
  });
  return acc;
}, {});

const defaultSizeId = trailerSizes[1]?.id ?? trailerSizes[0]?.id ?? null;
const defaultTypeId = trailerTypes[0]?.id ?? null;
const defaultWrapId = wrapPackages[0]?.id ?? null;

function StepProgress({ steps, currentIndex, onNavigate }) {
  return (
    <ol className="builder-progress">
      {steps.map((step, index) => {
        const status = index < currentIndex ? "completed" : index === currentIndex ? "current" : "pending";
        return (
          <li key={step.id} className={`builder-progress__item builder-progress__item--${status}`}>
            <button type="button" onClick={() => onNavigate(index)} disabled={index > currentIndex}>
              <span className="builder-progress__step">Paso {String(index + 1).padStart(2, "0")}</span>
              <span className="builder-progress__label">{step.label}</span>
              <span className="builder-progress__status">
                {status === "completed" ? "Completado" : status === "current" ? "En progreso" : "Pendiente"}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function StepSize({ value, onChange }) {
  const selectedSize = trailerSizes.find((size) => size.id === value) ?? trailerSizes[0];

  return (
    <div className="builder-step builder-step--split">
      <div className="builder-step__main">
        <div className="size-brief">
          <h3>{selectedSize.label}</h3>
          <p>{selectedSize.description}</p>
          <div className="size-brief__meta">
            <span>{selectedSize.length} ft</span>
            <span>{selectedSize.capacity}</span>
            <span>Desde {priceFormatter.format(selectedSize.price)}</span>
          </div>
          <ul className="size-brief__list">
            {selectedSize.idealFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="builder-step__options builder-step__options--condensed">
          {trailerSizes.map((size) => (
            <button
              key={size.id}
              type="button"
              className={`selection-card selection-card--minimal ${value === size.id ? "is-active" : ""}`}
              onClick={() => onChange(size.id)}
            >
              <span className="selection-card__label">{size.label}</span>
            </button>
          ))}
        </div>
      </div>
      <aside className="builder-step__aside">
        <div className="builder-preview-card">
          <span className="builder-preview-card__eyebrow">Vista de plataforma</span>
          <img src={selectedSize.heroImage} alt={selectedSize.label} loading="lazy" />
        </div>
      </aside>
    </div>
  );
}

function StepType({ value, onChange }) {
  const selectedType = trailerTypes.find((type) => type.id === value) ?? trailerTypes[0];

  return (
    <div className="builder-step builder-step--split">
      <div className="builder-step__main">
        <div className="pill-toggle" role="group">
          {trailerTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => onChange(type.id)}
              className={`pill-toggle__item ${value === type.id ? "is-active" : ""}`}
            >
              {type.label}
            </button>
          ))}
        </div>
        <div className="type-features">
          <h3>{selectedType.headline}</h3>
          <p>{selectedType.description}</p>
          <ul>
            {selectedType.features.map((feature) => (
              <li key={feature.label} className={`type-feature type-feature--${feature.status}`}>
                <span className="type-feature__icon" aria-hidden="true" />
                {feature.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <aside className="builder-step__aside">
        <div className="builder-preview-card">
          <span className="builder-preview-card__eyebrow">Ambiente sugerido</span>
          <img src={selectedType.image} alt={selectedType.label} loading="lazy" />
          <div className="builder-preview-card__footer">
            <span>Ajuste estimado</span>
            <strong>{priceFormatter.format(selectedType.typeAdjustment ?? 0)}</strong>
          </div>
        </div>
      </aside>
    </div>
  );
}

function StepEquipment({ categories, activeIndex, onChangeCategory, quantities, onChangeQuantity }) {
  const activeCategory = categories[activeIndex];
  const totalCategories = categories.length;

  return (
    <div className="builder-step">
      <div className="equipment-category-nav">
        <button
          type="button"
          className="equipment-nav-btn"
          onClick={() => onChangeCategory(activeIndex - 1)}
          disabled={activeIndex === 0}
        >
          Anterior
        </button>
        <div>
          <span className="equipment-category-nav__position">{activeCategory.title}</span>
          <span className="equipment-category-nav__count">
            Categoría {activeIndex + 1} de {totalCategories}
          </span>
        </div>
        <button
          type="button"
          className="equipment-nav-btn equipment-nav-btn--next"
          onClick={() => onChangeCategory(activeIndex + 1)}
          disabled={activeIndex === totalCategories - 1}
        >
          Siguiente
        </button>
      </div>

      <p className="equipment-category__description">{activeCategory.description}</p>

      <div className="equipment-grid">
        {activeCategory.items.map((item) => {
          const qty = quantities[item.id] ?? 0;
          return (
            <div className="equipment-card" key={item.id}>
              <div className="equipment-card__top">
                <h4>{item.name}</h4>
                <span className="equipment-card__price">{priceFormatter.format(item.basePrice)}</span>
              </div>
              <div className="equipment-card__options">
                {item.options.map((option) => (
                  <span key={option} className="equipment-chip">
                    {option}
                  </span>
                ))}
              </div>
              <div className="equipment-card__controls">
                <button
                  type="button"
                  onClick={() => onChangeQuantity(item, qty - 1)}
                  disabled={qty <= (item.min ?? 0)}
                >
                  -
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => onChangeQuantity(item, qty + 1)}
                  disabled={qty >= (item.max ?? 99)}
                >
                  +
                </button>
              </div>
              {(item.min ?? 0) > 0 && <span className="equipment-card__note">Mínimo {item.min}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepWrap({ value, onChange }) {
  const selectedWrap = wrapPackages.find((wrap) => wrap.id === value) ?? wrapPackages[0];

  return (
    <div className="builder-step builder-step--split">
      <div className="builder-step__main">
        <div className="wrap-options">
          {wrapPackages.map((wrap) => (
            <button
              key={wrap.id}
              type="button"
              className={`selection-card selection-card--wrap ${wrap.id === value ? "is-active" : ""}`}
              onClick={() => onChange(wrap.id)}
            >
              <span className="selection-card__label">{wrap.label}</span>
              <span className="selection-card__price">{priceFormatter.format(wrap.price)}</span>
              <p>{wrap.description}</p>
              <ul className="selection-card__list">
                {wrap.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </button>
          ))}
        </div>
      </div>
      <aside className="builder-step__aside">
        <div className="builder-preview-card">
          <span className="builder-preview-card__eyebrow">Referencia visual</span>
          <div className="builder-gallery">
            {selectedWrap.gallery.map((image, index) => (
              <img key={image} src={image} alt={`${selectedWrap.label} ${index + 1}`} loading="lazy" />
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function StepAddons({ selected, onToggle }) {
  return (
    <div className="builder-step">
      <div className="addon-grid addon-grid--wide">
        {additionalOptions.map((addon) => {
          const isActive = selected.includes(addon.id);
          return (
            <button
              key={addon.id}
              type="button"
              onClick={() => onToggle(addon.id)}
              className={`addon-card addon-card--wide ${isActive ? "is-active" : ""}`}
            >
              <div>
                <span className="addon-card__title">{addon.label}</span>
                <p className="addon-card__desc">{addon.description}</p>
              </div>
              <span className="addon-card__price">{priceFormatter.format(addon.price)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepSummary({ selectedSize, selectedType, selectedWrap, equipmentSelections, addonSelections, totals }) {
  return (
    <div className="builder-step builder-step--summary">
      <div className="summary-card">
        <header>
          <span className="summary-card__eyebrow">Trailer info</span>
          <h3>{selectedSize.label}</h3>
          <p>{selectedType.label}</p>
        </header>
        <div className="summary-card__body">
          <div className="summary-card__media">
            <img
              src={selectedWrap?.gallery?.[0] ?? selectedSize.heroImage}
              alt={selectedWrap?.label ?? selectedSize.label}
            />
            <div className="summary-pill">Tiempo estimado: 8-10 semanas</div>
          </div>
          <div className="summary-card__details">
            <section>
              <h4>Dimensiones</h4>
              <ul>
                <li>
                  <span>Longitud</span>
                  <span>{selectedSize.length} ft</span>
                </li>
                <li>
                  <span>Capacidad operativa</span>
                  <span>{selectedSize.capacity}</span>
                </li>
                <li>
                  <span>Inversión base</span>
                  <span>{priceFormatter.format(selectedSize.price)}</span>
                </li>
              </ul>
            </section>
            <section>
              <h4>Equipamiento</h4>
              <ul>
                {equipmentSelections.length === 0 && <li>Sin equipamiento seleccionado.</li>}
                {equipmentSelections.map((item) => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    <span>x{item.quantity}</span>
                    <span>{priceFormatter.format(item.subtotal)}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h4>Extras</h4>
              <ul>
                {addonSelections.length === 0 && <li>Sin extras añadidos.</li>}
                {addonSelections.map((addon) => (
                  <li key={addon.id}>
                    <span>{addon.label}</span>
                    <span>{priceFormatter.format(addon.price)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
      <aside className="summary-aside">
        <div className="summary-totals">
          <h3>Inversión estimada</h3>
          <div className="summary-totals__line">
            <span>Plataforma</span>
            <span>{priceFormatter.format(totals.size)}</span>
          </div>
          <div className="summary-totals__line">
            <span>Configuración</span>
            <span>{priceFormatter.format(totals.type)}</span>
          </div>
          <div className="summary-totals__line">
            <span>Equipamiento</span>
            <span>{priceFormatter.format(totals.equipment)}</span>
          </div>
          <div className="summary-totals__line">
            <span>Branding</span>
            <span>{priceFormatter.format(totals.wrap)}</span>
          </div>
          <div className="summary-totals__line">
            <span>Extras</span>
            <span>{priceFormatter.format(totals.addons)}</span>
          </div>
          <div className="summary-totals__grand">
            <span>Total</span>
            <strong>{priceFormatter.format(totals.total)}</strong>
          </div>
          <div className="summary-totals__foot">
            <span>Reserva sugerida (30%)</span>
            <strong>{priceFormatter.format(Math.round(totals.total * 0.3))}</strong>
          </div>
        </div>
        <div className="summary-actions">
          <button type="button" className="btn btn--primary">
            Pagar reserva
          </button>
          <button type="button" className="btn btn--ghost btn--ghost-dark">
            Apply to finance
          </button>
          <p className="summary-actions__note">
            Un especialista Panamerican te acompañará con layout CAD, checklists y plan de implementación.
          </p>
        </div>
      </aside>
    </div>
  );
}

function ensureMinimums(newQty, item) {
  if (newQty < (item.min ?? 0)) {
    return item.min ?? 0;
  }
  if (newQty > (item.max ?? 99)) {
    return item.max ?? 99;
  }
  return newQty;
}

function BuilderSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [sizeId, setSizeId] = useState(defaultSizeId);
  const [typeId, setTypeId] = useState(defaultTypeId);
  const [equipmentQuantities, setEquipmentQuantities] = useState(initialEquipmentState);
  const [equipmentCategoryIndex, setEquipmentCategoryIndex] = useState(0);
  const [wrapId, setWrapId] = useState(defaultWrapId);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const selectedSize = useMemo(
    () => trailerSizes.find((size) => size.id === sizeId) ?? trailerSizes[0],
    [sizeId]
  );
  const selectedType = useMemo(
    () => trailerTypes.find((type) => type.id === typeId) ?? trailerTypes[0],
    [typeId]
  );
  const selectedWrap = useMemo(
    () => wrapPackages.find((wrap) => wrap.id === wrapId) ?? wrapPackages[0],
    [wrapId]
  );

  const equipmentSelections = useMemo(() => {
    const list = [];
    equipmentCatalog.forEach((category) => {
      category.items.forEach((item) => {
        const quantity = equipmentQuantities[item.id] ?? 0;
        if (quantity > 0) {
          list.push({
            id: item.id,
            name: item.name,
            quantity,
            subtotal: quantity * item.basePrice,
          });
        }
      });
    });
    return list;
  }, [equipmentQuantities]);

  const addonSelections = useMemo(
    () => additionalOptions.filter((addon) => selectedAddons.includes(addon.id)),
    [selectedAddons]
  );

  const totals = useMemo(() => {
    const equipmentTotal = equipmentSelections.reduce((sum, item) => sum + item.subtotal, 0);
    const addonsTotal = addonSelections.reduce((sum, addon) => sum + addon.price, 0);
    const wrapTotal = selectedWrap?.price ?? 0;
    const sizeTotal = selectedSize?.price ?? 0;
    const typeTotal = selectedType?.typeAdjustment ?? 0;
    const overall = sizeTotal + typeTotal + equipmentTotal + wrapTotal + addonsTotal;
    return {
      size: sizeTotal,
      type: typeTotal,
      equipment: equipmentTotal,
      wrap: wrapTotal,
      addons: addonsTotal,
      total: overall,
    };
  }, [selectedSize, selectedType, selectedWrap, equipmentSelections, addonSelections]);

  const currentStepId = stepFlow[currentStep]?.id ?? "size";
  const stepInfo = STEP_CONFIG[currentStepId];

  const canProceed = () => {
    switch (currentStepId) {
      case "size":
        return Boolean(sizeId);
      case "type":
        return Boolean(typeId);
      case "equipment":
        return equipmentCatalog.every((category) =>
          category.items.every((item) => {
            const qty = equipmentQuantities[item.id] ?? 0;
            return qty >= (item.min ?? 0);
          })
        );
      case "wrap":
        return Boolean(wrapId);
      default:
        return true;
    }
  };

  const goToStep = (index) => {
    if (index < 0 || index > stepFlow.length - 1) return;
    if (index <= currentStep) {
      setCurrentStep(index);
    }
  };

  const handleNext = () => {
    if (!canProceed()) return;
    setCurrentStep((prev) => {
      const next = Math.min(prev + 1, stepFlow.length - 1);
      if (stepFlow[next]?.id !== "equipment") {
        setEquipmentCategoryIndex(0);
      }
      return next;
    });
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleQuantityChange = (item, newQty) => {
    setEquipmentQuantities((prev) => ({
      ...prev,
      [item.id]: ensureMinimums(newQty, item),
    }));
  };

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((addonId) => addonId !== id) : [...prev, id]
    );
  };

  const handleEquipmentCategoryChange = (index) => {
    if (index < 0 || index > equipmentCatalog.length - 1) return;
    setEquipmentCategoryIndex(index);
  };

  return (
    <section id="builder" className="section builder-wizard">
      <div className="container">
        <Reveal>
          <div className="builder-header">
            <div>
              <p className="eyebrow">{stepInfo.stepNumber}</p>
              <h2>{stepInfo.title}</h2>
            </div>
            <p className="builder-header__copy">{stepInfo.copy}</p>
          </div>
        </Reveal>

        <div className="builder-content">
          {currentStepId === "size" && <StepSize value={sizeId} onChange={setSizeId} />}
          {currentStepId === "type" && <StepType value={typeId} onChange={setTypeId} />}
          {currentStepId === "equipment" && (
            <StepEquipment
              categories={equipmentCatalog}
              activeIndex={equipmentCategoryIndex}
              onChangeCategory={handleEquipmentCategoryChange}
              quantities={equipmentQuantities}
              onChangeQuantity={handleQuantityChange}
            />
          )}
          {currentStepId === "wrap" && <StepWrap value={wrapId} onChange={setWrapId} />}
          {currentStepId === "addons" && <StepAddons selected={selectedAddons} onToggle={toggleAddon} />}
          {currentStepId === "summary" && (
            <StepSummary
              selectedSize={selectedSize}
              selectedType={selectedType}
              selectedWrap={selectedWrap}
              equipmentSelections={equipmentSelections}
              addonSelections={addonSelections}
              totals={totals}
            />
          )}
        </div>

        <div className="builder-navigation">
          <StepProgress steps={stepFlow} currentIndex={currentStep} onNavigate={goToStep} />
          <div className="builder-navigation__actions">
            <button
              type="button"
              className="btn btn--ghost btn--ghost-dark"
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              Atrás
            </button>
            {currentStepId !== "summary" && (
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Siguiente paso
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BuilderSection;