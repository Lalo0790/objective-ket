# Creates one KET student (Supabase admin API + ket_profiles row) and appends the login to /home/box/private/objective-ket.txt.
# The password is never printed. Usage: python3 tools/mkstudent.py <username> "<Display name>" [start_date YYYY-MM-DD] [exercises_per_week 5|3, default 5]
import json, os, secrets, subprocess, sys, urllib.request, datetime
u, name = sys.argv[1].lower(), sys.argv[2]
start = sys.argv[3] if len(sys.argv) > 3 else None
epw = int(sys.argv[4]) if len(sys.argv) > 4 else 5
env = dict(l.strip().split('=',1) for l in open('/home/box/private/objective-ielts.env') if '=' in l)
URL, SVC = env['SB_URL'].rstrip('/'), env['SB_SERVICE']
words = ['luna','tigre','pizza','nube','gato','rayo','mango','cohete','koala','robot','fuego','pato','sol','fresa','panda']
pw = f"{secrets.choice(words)}-{secrets.choice(words)}-{''.join(secrets.choice('23456789') for _ in range(3))}"
req = urllib.request.Request(URL+'/auth/v1/admin/users', data=json.dumps({'email': f'{u}@objective-ket.app', 'password': pw, 'email_confirm': True}).encode(), headers={'apikey':SVC,'Authorization':'Bearer '+SVC,'Content-Type':'application/json'})
try: uid = json.load(urllib.request.urlopen(req))['id']
except urllib.error.HTTPError as e: raise SystemExit(e.read().decode())
sd = f"'{start}'" if start else 'null'
sql = f"insert into ket_profiles(id,role,display_name,exercises_per_week,start_date,placement_required) values ('{uid}','student','{name.replace(chr(39), chr(39)*2)}',{epw},{sd},true);"
open('/tmp/mks.sql','w').write(sql); out = subprocess.run(['./tools/sbq.sh','/tmp/mks.sql'],capture_output=True,text=True).stdout; os.remove('/tmp/mks.sql')
if 'error' in out.lower(): raise SystemExit('profile insert failed: ' + out)
with open('/home/box/private/objective-ket.txt','a') as f:
    f.write(f"\n{name} (alta {datetime.date.today().isoformat()})\nStudent login  -> user: {u}     password: {pw}\n(Email: {u}@objective-ket.app; same shared app and Supabase project; placement test required on first login; do not change ket_settings.)\n")
os.chmod('/home/box/private/objective-ket.txt', 0o600)
print('ok', u)
