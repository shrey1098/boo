import os,sys;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
# transcribe my own generated clips, to check the words come out clearly
import sys,glob,re,numpy as np,soundfile as sf,sherpa_onnx as so
W=glob.glob(HERE+'/models/sherpa*whisper*')[0]+'/'
rec=so.OfflineRecognizer.from_whisper(encoder=W+'base.en-encoder.int8.onnx',decoder=W+'base.en-decoder.int8.onnx',tokens=W+'base.en-tokens.txt',num_threads=1)
def asr(a,r):
  a=np.concatenate([np.zeros(int(.2*r)),a,np.zeros(int(.4*r))]).astype(np.float32)
  s=rec.create_stream();s.accept_waveform(r,a);rec.decode_stream(s);return s.result.text.strip()
if __name__=='__main__':
  for f in sys.argv[1:]:
    a,r=sf.read(f);print(f.split('/')[-1],'|',asr(a,r))
