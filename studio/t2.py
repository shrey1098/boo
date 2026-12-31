import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import sys;
from eng import *
import parselmouth
from parselmouth.praat import call
def shift(a,sr,formant,median,rng=1.0,dur=1.0):
  s=parselmouth.Sound(a,sampling_frequency=sr);o=call(s,"Change gender",75,600,formant,median,rng,dur);return o.values[0]
def f0(a,sr):
  p=parselmouth.Sound(a,sampling_frequency=sr).to_pitch_ac(time_step=.01,pitch_floor=75,pitch_ceiling=700).selected_array['frequency'];v=p[p>0]
  st=12*np.log2(v/np.median(v));return dict(med=round(float(np.median(v))),sd=round(float(st.std()),2),r90=round(float(np.percentile(st,95)-np.percentile(st,5)),1))
