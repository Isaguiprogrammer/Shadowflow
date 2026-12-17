def add_fix(q, e):
    stems = [x[1] for x in q if x[0] == 'fix']
    def sim(w):
        a = w.rstrip('。？ ')
        return any(a in s or s.rstrip('。？ ') in w for s in stems)
    for w, r, why in e:
        if w != r and w and not sim(w) and ' y ' not in w:
            q.append(['fix', w, w, r, why]); return
    for w, r, why in e:
        if w != r and w and w not in [x[1] for x in q if x[0] == 'fix']:
            q.append(['fix', w, w, r, why]); return
