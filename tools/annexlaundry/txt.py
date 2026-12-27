import re,html,sys
s=open(sys.argv[1]).read()
t=re.sub(r'<script.*?</script>','',s,flags=re.S); t=re.sub(r'<style.*?</style>','',t,flags=re.S)
t=re.sub(r'<(p|div|h\d|li|tr|br)[^>]*>','\n',t); t=re.sub(r'<[^>]+>','',t); t=html.unescape(t)
t='\n'.join(l.strip() for l in t.split('\n') if l.strip())
print(t)
