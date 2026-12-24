import numpy as np,re
def load(p):
    b=open(p,'rb').read(); i=b.index(b'\n\n')+2; j=b.index(b'\n',i); m=re.match(rb'-Y (\d+) \+X (\d+)',b[i:j]); H,W=int(m[1]),int(m[2]); d=np.frombuffer(b,np.uint8)[j+1:]; o=np.zeros((H,W,4),np.uint8); k=0
    for y in range(H):
        k+=4
        for c in range(4):
            x=0
            while x<W:
                n=int(d[k]); k+=1
                if n>128: o[y,x:x+n-128,c]=d[k]; k+=1; x+=n-128
                else: o[y,x:x+n,c]=d[k:k+n]; k+=n; x+=n
    e=o[...,3].astype(np.int32); return o[...,:3].astype(np.float32)*np.ldexp(1.0,e-136)[...,None]
