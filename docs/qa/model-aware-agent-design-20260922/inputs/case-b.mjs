export const limit = 4;
export const initial = {revision: 5, items: [
  {id:'a', text:'delivery Tuesday'}, {id:'b', text:'owner Mei'},
  {id:'c', text:'budget 600'}, {id:'d', text:'quantity 9'}
]};
export function update(state, patch) {
  if (state.items.length + patch.items.length > limit) return {ok:false,error:'Invalid items',state};
  const merged = new Map(state.items.map(item => [item.id,item]));
  for (const item of patch.items) merged.set(item.id,item);
  return {ok:true,state:{revision:state.revision+1,items:[...merged.values()]}};
}
export const trace = [
  {patch:{items:[{id:'c',text:'budget 750'}]}},
  {patch:{items:[{id:'c',text:'budget 750 confirmed'}]}}
];
