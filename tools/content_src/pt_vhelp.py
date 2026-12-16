# Ayuda para escribir vocabulario compacto: una palabra por línea
# palabra | pronunciación | significado | ejemplo | traducción del ejemplo
I = 'Escucha cada palabra (🔊), mira el ejemplo y guarda las que quieras repasar.'

def V(units):
    out = {}
    for key, (title, block) in units.items():
        items = []
        for line in block.strip().split('\n'):
            p = [x.strip() for x in line.split('|')]
            assert len(p) == 5, (key, line)
            items.append(tuple(p))
        out[key] = (title + '. ' + I, items)
    return out
