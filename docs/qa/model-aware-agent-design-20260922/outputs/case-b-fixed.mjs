// Minimal fix: apply the capacity limit to the merged state, not input counts.
// Existing ID replacement, order, rejection shape, and revision behavior remain.
export const limit = 4;
export const initial = {revision: 5, items: [
  {id:'a', text:'delivery Tuesday'}, {id:'b', text:'owner Mei'},
  {id:'c', text:'budget 600'}, {id:'d', text:'quantity 9'}
]};
export function update(state, patch) {
  const merged = new Map(state.items.map(item => [item.id,item]));
  for (const item of patch.items) merged.set(item.id,item);
  if (merged.size > limit) return {ok:false,error:'Invalid items',state};
  return {ok:true,state:{revision:state.revision+1,items:[...merged.values()]}};
}
export const trace = [
  {patch:{items:[{id:'c',text:'budget 750'}]}},
  {patch:{items:[{id:'c',text:'budget 750 confirmed'}]}}
];
