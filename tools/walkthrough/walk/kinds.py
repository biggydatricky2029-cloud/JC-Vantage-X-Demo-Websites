# The simple blocks each kind of furniture is made of
def box(x0,x1,y0,y1,z0,z1,a=0): return [[(x0+x1)/2,(y0+y1)/2,max(.05,x1-x0),max(.05,y1-y0),z0,max(.05,z1-z0),a]]
def seat(back):
    # a sofa, armchair or chaise with its back to the N(orth, small y), S, W or E
    def f(x0,x1,y0,y1,s,b,a,t=.95,w=.6):
        o=box(x0,x1,y0,y1,.12,s)
        if back in 'NS': yb=(y0,y0+t) if back=='N' else (y1-t,y1);o+=box(x0,x1,*yb,.3,b);o+=box(x0,x0+w,y0,y1,.2,a)+box(x1-w,x1,y0,y1,.2,a)
        else: xb=(x0,x0+t) if back=='W' else (x1-t,x1);o+=box(*xb,y0,y1,.3,b);o+=box(x0,x1,y0,y0+w,.2,a)+box(x0,x1,y1-w,y1,.2,a)
        return o
    return f
def chair(back,t=.22):
    # a dining chair: what you see of the seat and legs, and a thin back
    def f(x0,x1,y0,y1,s,b):
        o=box(x0,x1,y0,y1,0,s)
        if back in 'NS': yb=(y0,y0+t) if back=='N' else (y1-t,y1);o+=box(x0,x1,*yb,s-.1,b)
        else: xb=(x0,x0+t) if back=='W' else (x1-t,x1);o+=box(*xb,y0,y1,s-.1,b)
        return o
    return f
def bed(head,pil=1.5):
    # mattress and covers, a headboard at one end, and the pillows against it
    def f(x0,x1,y0,y1,h,hb,t=.35):
        o=box(x0,x1,y0,y1,.05,h)
        if head=='E': o+=box(x1-t,x1,y0-.2,y1+.2,.3,hb)+box(x1-t-pil,x1-t,y0+.3,y1-.3,h-.2,h+.75)
        if head=='W': o+=box(x0,x0+t,y0-.2,y1+.2,.3,hb)+box(x0+t,x0+t+pil,y0+.3,y1-.3,h-.2,h+.75)
        if head=='N': o+=box(x0-.2,x1+.2,y0,y0+t,.3,hb)+box(x0+.3,x1-.3,y0+t,y0+t+pil,h-.2,h+.75)
        if head=='S': o+=box(x0-.2,x1+.2,y1-t,y1,.3,hb)+box(x0+.3,x1-.3,y1-t-pil,y1-t,h-.2,h+.75)
        return o
    return f
