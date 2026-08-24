import React, { useState } from 'react';
import { 
  Printer, 
  Truck, 
  MapPin, 
  CheckCircle, 
  FileText, 
  PackageCheck, 
  Clock, 
  HelpCircle, 
  ChevronRight, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PrintServiceView({ documentToPrint, onOrderCreated, PRINT_PRICING }) {
  const doc = documentToPrint || {
    title: 'DBMS Complete Unit 1–5 Master Notes',
    pageCount: 87,
    subject: 'DBMS',
    college: 'IIT Bombay'
  };

  const [pageRangeMode, setPageRangeMode] = useState('all'); // 'all', 'custom'
  const [customRange, setCustomRange] = useState(`1-${doc.pageCount || 87}`);
  const [paperGsm, setPaperGsm] = useState('70gsm');
  const [printColor, setPrintColor] = useState('bw'); // 'bw', 'color'
  const [printSides, setPrintSides] = useState('double'); // 'double', 'single'
  const [bindingType, setBindingType] = useState('spiral'); // 'none', 'stapled', 'spiral', 'softcover', 'hardcover'
  const [quantity, setQuantity] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState('pickup'); // 'pickup', 'home'
  const [deliveryAddress, setDeliveryAddress] = useState('Hostel Block B, Room 204, ABC Tech Campus');
  const [pickupPoint, setPickupPoint] = useState('Central Library Ground Floor Desk');

  const [placedOrder, setPlacedOrder] = useState(null);

  // Price Calculation Logic
  const effectivePageCount = pageRangeMode === 'all' 
    ? (doc.pageCount || 87) 
    : Math.max(1, Math.min(doc.pageCount || 87, parseInt(customRange.split('-')[1]) || 15));

  const basePricePerPage = printColor === 'bw' ? PRINT_PRICING.bwPerPage : PRINT_PRICING.colorPerPage;
  const sidesMultiplier = printSides === 'double' ? PRINT_PRICING.doubleSidedMultiplier : 1.0;
  const gsmAddon = paperGsm === '80gsm' ? 0.25 : paperGsm === '100gsm' ? 0.75 : 0;

  const printPagesCost = Math.round(effectivePageCount * (basePricePerPage + gsmAddon) * sidesMultiplier * quantity);
  const bindingCost = (PRINT_PRICING.bindings[bindingType] || 0) * quantity;
  const deliveryCost = PRINT_PRICING.delivery[deliveryMethod] || 10;
  const totalAmount = printPagesCost + bindingCost + deliveryCost;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const newOrder = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      docTitle: doc.title,
      pageCount: effectivePageCount,
      paperType: `A4 (${paperGsm.toUpperCase()})`,
      printStyle: printColor === 'bw' ? 'Black & White' : 'Full Color',
      binding: bindingType.toUpperCase() + ' BINDING',
      quantity,
      totalCost: totalAmount,
      deliveryMethod: deliveryMethod === 'pickup' ? `Campus Pickup (${pickupPoint})` : `Home Delivery (${deliveryAddress})`,
      status: 'Order Placed & Processing',
      orderDate: new Date().toISOString().split('T')[0]
    };

    setPlacedOrder(newOrder);
    if (onOrderCreated) onOrderCreated(newOrder);
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
  };

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(18, 24, 38, 0.95) 0%, rgba(6, 78, 59, 0.4) 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
            <span className="badge badge-emerald">🖨️ Online Notes to Physical Copy Delivery</span>
            <span className="badge badge-indigo">Partnered Campus Printers</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'white' }}>Get Spiral Printed Copy Delivered</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Transform digital PDFs into high-quality physical notebooks! Choose paper thickness, binding, and get home or campus desk delivery.
          </p>
        </div>

        <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', textAlign: 'right' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Selected Document:</div>
          <div style={{ fontWeight: 700, color: 'white', fontSize: '0.95rem' }}>{doc.title}</div>
          <div style={{ fontSize: '0.75rem', color: '#34D399' }}>{doc.pageCount || 87} Pages Total</div>
        </div>
      </div>

      {placedOrder ? (
        /* Order Placed Success & Live Tracking State */
        <div className="glass-panel animate-fade-in" style={{ padding: '2.5rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ width: '70px', height: '70px', background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10B981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <CheckCircle size={36} color="#34D399" />
          </div>

          <h2 style={{ fontSize: '1.8rem', color: 'white', marginBottom: '0.5rem' }}>
            Print Order Confirmed! (#{placedOrder.id})
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Your document has been sent to our local campus printing hub. It will be printed, bound, and ready shortly!
          </p>

          {/* Live Order Timeline Progress */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2rem', textAlign: 'left' }}>
            <h4 style={{ fontSize: '0.95rem', color: 'white', marginBottom: '1.25rem' }}>📦 Live Order Status Tracker:</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
              {[
                { title: 'Order Received & Sent to Campus Printer', done: true, time: 'Just Now' },
                { title: 'Printing & High-Quality Binding in Progress', done: true, time: 'In Progress' },
                { title: 'Quality Check & Packed in Sealed Sleeve', done: false, time: 'Pending' },
                { title: `Out for ${placedOrder.deliveryMethod}`, done: false, time: 'Expected Today' }
              ].map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: step.done ? '#10B981' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.78rem', fontWeight: 700 }}>
                    {step.done ? '✓' : idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', color: step.done ? 'white' : 'var(--text-muted)', fontWeight: step.done ? 600 : 400 }}>{step.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => setPlacedOrder(null)}>
              🖨️ Order Another Print Copy
            </button>
          </div>
        </div>
      ) : (
        /* Print Configuration Wizard */
        <form onSubmit={handlePlaceOrder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          
          {/* Left Column: Print Options & Paper Settings */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            
            <h3 style={{ fontSize: '1.15rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
              <Printer color="#10B981" size={20} /> Step 1: Print & Paper Options
            </h3>

            {/* Pages Selection */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', display: 'block', marginBottom: '0.5rem' }}>Pages to Print</label>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setPageRangeMode('all')}
                  style={{
                    flex: 1,
                    background: pageRangeMode === 'all' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                    border: pageRangeMode === 'all' ? '1px solid #10B981' : '1px solid var(--border-light)',
                    color: pageRangeMode === 'all' ? '#34D399' : 'var(--text-secondary)',
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  All Pages (1 – {doc.pageCount || 87})
                </button>
                <button
                  type="button"
                  onClick={() => setPageRangeMode('custom')}
                  style={{
                    flex: 1,
                    background: pageRangeMode === 'custom' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                    border: pageRangeMode === 'custom' ? '1px solid #10B981' : '1px solid var(--border-light)',
                    color: pageRangeMode === 'custom' ? '#34D399' : 'var(--text-secondary)',
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  Custom Range (e.g. 1-25)
                </button>
              </div>

              {pageRangeMode === 'custom' && (
                <input
                  type="text"
                  value={customRange}
                  onChange={(e) => setCustomRange(e.target.value)}
                  placeholder="e.g. 1-30"
                  style={{ width: '100%', marginTop: '0.5rem', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.45rem 0.75rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                />
              )}
            </div>

            {/* Print Color Style */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', display: 'block', marginBottom: '0.5rem' }}>Print Color</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div
                  onClick={() => setPrintColor('bw')}
                  style={{
                    background: printColor === 'bw' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: printColor === 'bw' ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'white', fontSize: '0.85rem' }}>Black & White</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>₹1.25 per page (Standard)</div>
                </div>

                <div
                  onClick={() => setPrintColor('color')}
                  style={{
                    background: printColor === 'color' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: printColor === 'color' ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'white', fontSize: '0.85rem' }}>Full Color 🎨</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>₹3.50 per page (Vibrant)</div>
                </div>
              </div>
            </div>

            {/* Single vs Double Sided */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', display: 'block', marginBottom: '0.5rem' }}>Printing Side</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div
                  onClick={() => setPrintSides('double')}
                  style={{
                    background: printSides === 'double' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: printSides === 'double' ? '1px solid #10B981' : '1px solid var(--border-light)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 600, color: '#34D399', fontSize: '0.85rem' }}>Double-Sided 🌱</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Save 15% + Eco Paper Saver</div>
                </div>

                <div
                  onClick={() => setPrintSides('single')}
                  style={{
                    background: printSides === 'single' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                    border: printSides === 'single' ? '1px solid var(--border-light)' : '1px solid var(--border-light)',
                    padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ fontWeight: 600, color: 'white', fontSize: '0.85rem' }}>Single-Sided</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Blank side for extra notes</div>
                </div>
              </div>
            </div>

            {/* Binding Options */}
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'white', display: 'block', marginBottom: '0.5rem' }}>Binding Style</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[
                  { id: 'spiral', label: '🌀 Spiral Binding', cost: '₹25' },
                  { id: 'stapled', label: '📌 Stapled Cover', cost: '₹10' },
                  { id: 'softcover', label: '📘 Softcover Book', cost: '₹50' },
                  { id: 'none', label: '📄 Loose Punched', cost: 'Free' }
                ].map((b) => (
                  <div
                    key={b.id}
                    onClick={() => setBindingType(b.id)}
                    style={{
                      background: bindingType === b.id ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      border: bindingType === b.id ? '1px solid #6366F1' : '1px solid var(--border-light)',
                      padding: '0.6rem',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      color: 'white',
                      display: 'flex',
                      justify: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span>{b.label}</span>
                    <span style={{ fontSize: '0.72rem', color: '#818CF8' }}>{b.cost}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Delivery & Instant Pricing Calculator */}
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            
            <div>
              <h3 style={{ fontSize: '1.15rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
                <Truck color="#6366F1" size={20} /> Step 2: Delivery & Address
              </h3>

              {/* Delivery Selector */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div
                  onClick={() => setDeliveryMethod('pickup')}
                  style={{
                    background: deliveryMethod === 'pickup' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: deliveryMethod === 'pickup' ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <div style={{ fontWeight: 600, color: 'white', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <MapPin size={16} color="#6366F1" /> 🏫 Campus Pickup Point (Fastest)
                    </div>
                    <span className="badge badge-emerald">₹10 Fee</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginLeft: '1.5rem' }}>
                    Pick up from local library / hostel stationery desk anytime today.
                  </div>
                </div>

                <div
                  onClick={() => setDeliveryMethod('home')}
                  style={{
                    background: deliveryMethod === 'home' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: deliveryMethod === 'home' ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    padding: '0.85rem',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                    <div style={{ fontWeight: 600, color: 'white', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Truck size={16} color="#10B981" /> 🚚 Hostel Room / Home Delivery
                    </div>
                    <span className="badge badge-indigo">₹45 Delivery</span>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginLeft: '1.5rem' }}>
                    Direct courier delivery to your hostel room door.
                  </div>
                </div>
              </div>

              {/* Address input */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  {deliveryMethod === 'pickup' ? 'Selected Campus Pickup Location' : 'Delivery Address / Hostel Room #'}
                </label>
                {deliveryMethod === 'pickup' ? (
                  <select
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                  >
                    <option value="Central Library Ground Floor Desk">Central Library Ground Floor Desk</option>
                    <option value="Hostel Block A Stationery Counter">Hostel Block A Stationery Counter</option>
                    <option value="Student Union Building Pickup Kiosk">Student Union Building Pickup Kiosk</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                  />
                )}
              </div>

              {/* Price Calculation Summary Box */}
              <div style={{ background: 'rgba(0, 0, 0, 0.25)', border: '1px solid var(--border-light)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'white', marginBottom: '0.75rem', borderBottom: '1px dotted var(--border-light)', paddingBottom: '0.5rem' }}>
                  💰 Transparent Price Breakdown:
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Print Cost ({effectivePageCount} pages × {printColor === 'bw' ? '₹1.25' : '₹3.50'}):</span>
                    <span style={{ color: 'white' }}>₹{printPagesCost}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Binding ({bindingType.toUpperCase()}):</span>
                    <span style={{ color: 'white' }}>₹{bindingCost}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Delivery ({deliveryMethod === 'pickup' ? 'Pickup Desk' : 'Hostel Door'}):</span>
                    <span style={{ color: 'white' }}>₹{deliveryCost}</span>
                  </div>

                  <div style={{ borderTop: '1px dashed var(--border-light)', paddingTop: '0.6rem', marginTop: '0.4rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 800, color: '#34D399' }}>
                    <span>Total Amount Payable:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Place Order Button */}
            <button 
              type="submit"
              className="btn-emerald"
              style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem', marginTop: '1.5rem', boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)' }}
            >
              <PackageCheck size={20} /> Place Print Order (₹{totalAmount})
            </button>

          </div>

        </form>
      )}

    </div>
  );
}
