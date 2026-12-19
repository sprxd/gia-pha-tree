-- Vai trò riêng cho con rể, liên kết với con gái qua id_vo.
-- Chạy một lần trong Supabase SQL Editor trước khi dùng tính năng.
alter table public.members
  add column if not exists id_vo text not null default '';

create index if not exists members_id_vo_idx
  on public.members (id_vo)
  where id_vo <> '';

comment on column public.members.id_vo is
  'ID người vợ (vai_tro=con_gai) liên kết với thành viên con rể (vai_tro=chong_re).';
