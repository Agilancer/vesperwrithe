from PIL import Image
i=Image.open('/home/user/vesperwrithe/shots/work/mal/r1.png').convert('RGB')
i.crop((1260,0,1920,400)).resize((1980,1200),0).save('/home/user/vesperwrithe/shots/work/mal/r1c.png')
a=i.crop((1640,250,1800,400)).resize((960,900),0); b=i.crop((1310,340,1470,400)).resize((960,360),0); o=Image.new('RGB',(960,1270)); o.paste(a,(0,0)); o.paste(b,(0,910)); o.save('/home/user/vesperwrithe/shots/malrec/sz.png')
