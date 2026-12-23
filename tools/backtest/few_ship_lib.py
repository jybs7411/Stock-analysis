import numpy as np
def new(x, v, n, T):   # x 가 새로 참이 된 날(값이 없는 날은 앞 값을 잇는다)
    x = x & v; ix = np.where(v, np.arange(T)[None], 0); np.maximum.accumulate(ix, 1, out=ix); x = np.take_along_axis(x, ix, 1); return x & ~np.c_[np.ones((n, 1), bool), x[:, :-1]]
