var e=String.raw`
#Network
retest|run the test list of an application again. It exists only here|retest [application] [finding]...|F1~only the cases of this finding|retest~Does the repair hold?;retest parcels F1~Only finding F1
patch|apply a diff file to an original|patch [-pNUM] [-R] [--dry-run] [-i file]|-p1~remove the first folder of each file name;-R~take the change back;--dry-run~only show what would happen;-i FILE~read the patch from this file|patch < fix.diff~Change the files as the diff says;patch -R < fix.diff~Undo it
flask|work with a Flask application|flask [--app name] command|--app NAME~the module with the application;routes~show all addresses;--version~show the version|flask --app app routes~Which addresses does this application have?
pip-audit|compare the packages of a Python project with the known holes|pip-audit [-r requirements.txt]|-r FILE~check a list, not the environment|pip-audit~Check the active environment;pip-audit -r requirements.txt~Check a list of parts
pip-compile|write a list of parts with exact versions|pip-compile [--generate-hashes] [-o file] requirements.in|--generate-hashes~a hash for each file;-o FILE~name of the result|pip-compile --generate-hashes requirements.in~Write requirements.txt with all parts of the parts
cyclonedx-py|write a list of parts (SBOM)|cyclonedx-py requirements [file] [-o sbom.json]|requirements~from a requirements file;environment~from an environment;-o FILE~name of the result|cyclonedx-py requirements requirements.txt -o sbom.json~The list for the next audit
npm|packages for JavaScript|npm command|ci~install exactly what the lock file says;install~install, and change the lock file if needed;audit~look for known holes;audit fix~repair them;ls --all~all parts;view NAME versions~which versions exist|npm ci~For servers and pipelines;npm audit~Known holes in this project
node|run JavaScript without a browser|node [--check] [--test] [-e code] [file.js]|--check~only look for mistakes in the syntax;--test~run all files like *.test.js;-e CODE~run this text|node server.js~Start a program;node --test~Run the tests of this folder
`;export{e as a};
