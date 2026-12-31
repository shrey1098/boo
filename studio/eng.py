import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import sherpa_onnx as so,glob,numpy as np,soundfile as sf,time,sys
S=glob.glob(HERE+'/models/sherpa*supertonic*')[0]+'/'
def supertonic(threads=1):
  m=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=S+'duration_predictor.int8.onnx',text_encoder=S+'text_encoder.int8.onnx',vector_estimator=S+'vector_estimator.int8.onnx',vocoder=S+'vocoder.int8.onnx',tts_json=S+'tts.json',unicode_indexer=S+'unicode_indexer.bin',voice_style=S+'voice.bin'),num_threads=threads)
  return so.OfflineTts(so.OfflineTtsConfig(model=m))
def st_say(t,text,sid=0,speed=1.0,steps=12):
  g=so.GenerationConfig();g.sid=sid;g.speed=speed;g.num_steps=steps;g.extra={'lang':'en'}
  a=t.generate(text,g);return np.array(a.samples,dtype=np.float64),a.sample_rate
