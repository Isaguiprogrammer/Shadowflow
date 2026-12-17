TYPES=('Essay','Email','Review','Story')
def W(title,type,task,points,useful,sample):
    assert type in TYPES,type
    assert 2<=len(points)<=5 and len(sample)==len(points) or sample==[],(title,len(points),len(sample))
    return {'title':title,'type':type,'task':task,'points':points,'useful':useful,'sample':sample}
