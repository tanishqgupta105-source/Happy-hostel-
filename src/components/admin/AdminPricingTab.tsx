import React, { useState } from 'react';
import { useHostel } from '../../context/HostelContext';
import { PricingOffer } from '../../types';
import { Sparkles, Check, Edit2, Save, RotateCcw } from 'lucide-react';

export const AdminPricingTab: React.FC = () => {
  const { offers, updateOffer } = useHostel();
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [formState, setFormState] = useState<PricingOffer>({
    duration: '',
    durationLabel: '',
    price: 0,
    originalPrice: 0,
    badge: '',
    description: '',
    includes: [],
    popular: false,
  });

  const handleStartEdit = (index: number, offer: PricingOffer) => {
    setEditingIndex(index);
    setFormState({
      ...offer,
      includes: [...offer.includes],
    });
  };

  const handleSave = (index: number) => {
    updateOffer(index, formState);
    setEditingIndex(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-xl font-bold text-stone-900">
            Inauguration Offers & Stay Tariff Manager
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Update hourly rest slots, whole-day tariffs, and promotional discount labels live across the site.
          </p>
        </div>
      </div>

      {/* Offers List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer, index) => {
          const isEditing = editingIndex === index;

          return (
            <div
              key={offer.duration}
              className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
                offer.popular
                  ? 'bg-gradient-to-b from-[#FAF2F9] to-white border-[#280826]/30 shadow-card'
                  : 'bg-white border-stone-200 shadow-sm'
              }`}
            >
              {isEditing ? (
                /* Edit Form Mode */
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-stone-900 font-serif text-base">
                      Edit {offer.duration} Offer
                    </span>
                    <label className="flex items-center gap-1 text-[11px] text-stone-600">
                      <input
                        type="checkbox"
                        checked={formState.popular || false}
                        onChange={(e) =>
                          setFormState({ ...formState, popular: e.target.checked })
                        }
                        className="rounded"
                      />
                      <span>Highlight (Popular)</span>
                    </label>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Badge Text
                    </label>
                    <input
                      type="text"
                      value={formState.badge || ''}
                      onChange={(e) =>
                        setFormState({ ...formState, badge: e.target.value })
                      }
                      placeholder="e.g. Best Value Offer"
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Offer Price (₹) *
                      </label>
                      <input
                        type="number"
                        value={formState.price}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            price: Number(e.target.value) || 0,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 font-bold font-serif focus:outline-none focus:border-[#280826]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Original Price (₹)
                      </label>
                      <input
                        type="number"
                        value={formState.originalPrice || ''}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            originalPrice: Number(e.target.value) || undefined,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Duration Subtitle
                    </label>
                    <input
                      type="text"
                      value={formState.durationLabel}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          durationLabel: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={formState.description}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          description: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#280826] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      className="px-3 py-1.5 rounded-xl bg-stone-100 text-stone-700 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSave(index)}
                      className="px-4 py-1.5 rounded-xl bg-[#280826] text-[#F6E7B8] font-bold shadow hover:bg-[#3B0C38]"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              ) : (
                /* View Card Mode */
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#280826]/10 text-[#280826]">
                      {offer.badge || offer.duration}
                    </span>
                    <button
                      onClick={() => handleStartEdit(index, offer)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors flex items-center gap-1 text-xs cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Tariff</span>
                    </button>
                  </div>

                  <h4 className="font-serif text-2xl font-bold text-stone-900">
                    {offer.duration} Stay
                  </h4>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {offer.durationLabel}
                  </p>

                  <div className="my-5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-extrabold text-[#280826]">
                        ₹{offer.price}
                      </span>
                      {offer.originalPrice && (
                        <span className="text-sm text-stone-400 line-through">
                          ₹{offer.originalPrice}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-stone-500">
                        /- Net
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                      {offer.description}
                    </p>
                  </div>

                  {/* Bullet list */}
                  <div className="space-y-1.5 pt-3 border-t border-stone-100 text-xs text-stone-600">
                    {offer.includes.map((inc, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
