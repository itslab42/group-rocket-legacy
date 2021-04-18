import iziToast from "izitoast";
import config from "@config";

function initiateHGRendering() {
    const CR = chrome.runtime,
        CS = chrome.storage;

    setInterval(keepFrameHot, 1200)

    // Main
    function keepFrameHot() {
        if(isValidPage(window.location.href)) {
            if(!$('#HGR_Container').length) renderHG();
            validateUser();
        }
    }
    function renderHG() {
        let HGR_Container = `<div id="HGR_Container" class="ue3kfks5 pw54ja7n dhix69tm wkznzc2l l82x9zwi uo3d90p7 cwj9ozl2 sjgh65i0">
            <div class="card">
                <div class="card-header">
                    <div class="card-header-title oo9gr5id is-centered">${config.company.productName}</div>
                </div>
                <div class="card-content">
                    <div class="columns is-mobile">
                        <div class="column has-text-centered">
                            <figure class="image is-128x128" style="margin: auto">
                                <img src="${config.company.publicAssets.logoURL}" alt="${config.company.name} Logo">
                            </figure>
                            <div class="hg-title oo9gr5id">${config.company.name}</div>
                            <div class="hg-subtitle oo9gr5id">${config.company.tagline}</div>
                        </div>
                        <div class="column mt-5">
                            <div class="mb-2 oo9gr5id jagab5yi">Logged In as: <code class="b3i9ofy5" id="userID">nobody</code></div>
                            <div id="HGDash" class="mt-1" style="display: none">
                                <div class="columns is-mobile">
                                    <div class="column">
                                        <div class="oo9gr5id jagab5yi">Select FB Group:</div>
                                    </div>
                                    <div class="column is-three-fifths">
                                        <div class="select tdjehn4e">
                                            <select class="oo9gr5id" id="HG_GroupSelector">
                                                <option>No Group Found!</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div class="columns is-mobile">
                                    <div class="column">
                                        <button id="redirectToDashboardButton" class="button b3i9ofy5 oo9gr5id">DashBoard</button>
                                    </div>
                                    <div class="column">
                                        <button id="logOutButton" class="button b3i9ofy5 oo9gr5id">Log Out</button>
                                    </div>
                                </div>
                            </div>
                            <div class="columns is-mobile" id="HGMessage">
                                <div class="column">
                                    <div class="oo9gr5id jagab5yi">
                                        <code class="b3i9ofy5" style="color: red; font-size: 1rem; font-weight: 600;">you need to login to use the tool.</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

        let groupRequestsContainer = $('div[role="main"] > div > div > div > div');
        if(groupRequestsContainer.length > 0) {
            if(groupRequestsContainer.find('#HGR_Container').length < 1) {
                groupRequestsContainer.first().prepend(HGR_Container);
            }
        }
        $('div[aria-label="Approve"]').each(function () {
            if ($(this).prev(".HGR_approve").length < 1) {
                $(this).before(`<button style="display: flex;font-size: 15px;" class="HGR_btn HGR_approve oajrlxb2 s1i5eluu gcieejh5 bn081pho humdl8nn izx4hr6d rq0escxv nhd2j8a9 j83agx80 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys tkv8g59h qt6c0cv9 fl8dtwsd i1ao9s8h esuyzwwr f1sip0of lzcic4wl l9j0dhe7 abiwlrkh p8dawk7l beltcj47 p86d2i9g aot14ch1 kzx2olss cbu4d94t taijpn5t ni8dbmo4 stjgntxs k4urcfbm tv7at329"> Approve </button>`);
                // $(this).hide();
                $(this).remove();
            }
        });
        let approveAll = $('div[aria-label="Approve All"]');
        if (approveAll.length > 0) {
            if (approveAll.prev(".HGR_approveAll").length < 1) {
                approveAll.before(`<button style="display: flex;font-size: 15px;" class="HGR_approveAll oajrlxb2 s1i5eluu gcieejh5 bn081pho humdl8nn izx4hr6d rq0escxv nhd2j8a9 j83agx80 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys tkv8g59h qt6c0cv9 fl8dtwsd i1ao9s8h esuyzwwr f1sip0of lzcic4wl l9j0dhe7 abiwlrkh p8dawk7l beltcj47 p86d2i9g aot14ch1 kzx2olss cbu4d94t taijpn5t ni8dbmo4 stjgntxs k4urcfbm tv7at329"> Approve All</button>`);
            }
            // approveAll.hide()
            approveAll.remove()
        }

        $('#redirectToDashboardButton').off().on('click', function () {
            sendMessage("redirect", {target: 'dashboard'}).then(r => console.log(`HelloWare API Status: ${r.status}`))
        })
        $('#logOutButton').off().on('click', function() {
            sendMessage("logOut", {method: "purge"}).then(r => console.log(`HelloWare API Status: ${r.status}`))
        })
        $("body").off()
            .on("click", "button.HGR_approve", function () {
                approveUser($(this));
            })
            .on("click", "button.HGR_approveAll", function () {
                approveAllUsers($(this));
            })
    }

    // Main
    function approveUser(btn) {
        isApiKeyValid()
            .then(response => {
                if(response) {
                    if(hasGroups()) {
                        btn.prop('disabled', true);
                        let wrapper = btn.closest('.a8nywdso.f10w8fjw.rz4wbd8a.pybr56ya');
                        let data = scrapData(wrapper);
                        saveDataToChromeStorage(data);
                    } else noGroupError()
                } else apiKeyError()
            })
            .catch(error => {
                notify("error", {
                    title: "Error",
                    message: config.errors.UNKNOWN_ERROR
                })
            })
    }
    function approveAllUsers(btn) {
        isApiKeyValid()
            .then(response => {
                if(response) {
                    if(hasGroups()) {
                        btn.prop('disabled', true);
                        const requestsContainer = $("div.k4urcfbm.dp1hu0rb.d2edcug0.cbu4d94t.j83agx80.bp9cbjyn"),
                            requestWrapper = requestsContainer.find(".l9j0dhe7.stjgntxs.ni8dbmo4.ap1mbyyd.dhix69tm.wkznzc2l.ibutc8p7.l82x9zwi.uo3d90p7.cwj9ozl2");

                        let data = []
                        console.log(requestWrapper.children())
                        requestWrapper.children().each(function(e) {
                            let contact = scrapData($(this))
                            data.push(contact);
                        })
                        saveDataToChromeStorage(data);
                    } else noGroupError()
                } else apiKeyError()
            })
            .catch(error => {
                notify("error", {
                    title: "Error",
                    message: config.errors.UNKNOWN_ERROR
                })
                console.log(error)
            })
    }
    function saveDataToChromeStorage(data) {
        CS.local.get(["HelloWarePendingContacts"], contacts => {
            let pendingContacts = []
            if(!!contacts.HelloWarePendingContacts) {
                pendingContacts = [...new Set(contacts.HelloWarePendingContacts.concat(data))];
            } else pendingContacts = [...new Set(pendingContacts.concat(data))];
            CS.local.set({HelloWarePendingContacts: pendingContacts}, () => {
                notify("success", {
                    title: "Success",
                    message: "Your data has been collected. It will be synced soon."
                })
            })
        })
    }
    function scrapData(wrapper) {
        let nameWrapper = wrapper.find(".oajrlxb2.g5ia77u1.qu0x051f.esr5mh6w.e9989ue4.r7d6kgcz.rq0escxv.nhd2j8a9.nc684nl6.p7hjln8o.kvgmc6g5.cxmmr5t8.oygrvhab.hcukyx3x.jb3vyjys.rz4wbd8a.qt6c0cv9.a8nywdso.i1ao9s8h.esuyzwwr.f1sip0of.lzcic4wl.gmql0nx0.gpro0wi8.lrazzd5p"),
            applicantName = nameWrapper.text(),
            fullName = applicantName.split(' '),
            firstName = fullName[0],
            lastName = fullName[fullName.length - 1],
            username = nameWrapper.attr('href').match(/https?\:\/\/(?:www\.)?facebook\.com\/(\d+|[A-Za-z0-9\.]+)\/?/)[1],
            applicantAnswers = [],
            FBGroupName = window.location.href.match(/\/groups\/([\w.]*)\//)[1],
            FBGroupID = $('#HG_GroupSelector').val(),
            address = [];
        wrapper.find('.orn4t191').children().each(function() {
            let text = $(this).text();
            if(text.includes('Lives in ')) {
                let address1 = text.replace('Lives in ', '')
                address = address1.split(',');
            }
        });
        let city = !!address[0] ? address[0].trim() : null,
            state = !!address[1] ? address[1].trim() : null

        wrapper.find("ul li").each(function () {
            applicantAnswers.push({
                question: $(this).find("span").first().text(),
                answer: $(this).find("div.aahdfvyu span").text(),
            });
        });

        return {
            name: applicantName,
            username: username,
            firstName: firstName,
            lastName: lastName,
            city: city,
            state: state,
            group: {
                _id: FBGroupID,
                name: FBGroupName,
                answers: applicantAnswers
            },
            applicantAnswers
        }
    }

    // Helpers
    function apiKeyError() {
        notify("error", {
            title: "Error",
            message: config.errors.INVALID_API_KEY
        })
    }
    function noGroupError() {
        notify("error", {
            title: "Error",
            message: config.errors.NO_GROUPS_FOUND
        })
    }
    function isApiKeyValid() {
        return sendMessage('validateApiKey').then(response => response.isApiKeyValid);
    }
    function hasGroups() {
        return $('#HG_GroupSelector').val() !== "No Group Found!"
    }
    function isValidPage(page) {
        const regex = /^(?:https?:\/\/www\.)facebook.com\/groups\/([\w.]*)\/(?:member-requests|requests)(?:\/?\?{0}|\/?\?.*)$/;
        return regex.test(page)
    }
    function notify (type, options) {
        if(!["info", "success", "warning", "error", "show"].includes(type)) return;
        iziToast[type]({
            title: options.title,
            message: options.message,
            closeOnEscape: true,
            closeOnClick: true,
            position: "topRight",
            displayMode: 2
        });
    }
    function sendMessage(action = "", params = {}) {
        return new Promise((resolve, reject) => {
            CR.sendMessage({action: action, params: params}, response => {
                if(CR.lastError) {
                    let message;
                    switch (chrome.runtime.lastError.message){
                        case config.errors.chrome.CONNECTION_FAILED:
                            message = config.errors.CONNECTION_FAILED
                            break;

                        case config.errors.chrome.PORT_CLOSED:
                            message = config.errors.INTERNAL_SERVER_ERROR
                            break;

                        default:
                            message = config.errors.UNKNOWN_ERROR
                            break;
                    }
                    notify("error", {
                        title: "Error",
                        message: message
                    })
                    reject(message)
                }
                resolve(response)
            })
        })
    }
    function setUser(user) {
        if(!!user) {
            $('#userID').text(user.email)
            $('#HGDash').show();
            $('#HGMessage').hide();
            let groups = Object.values(user.groups).map(group => {
                return {
                    _id: group.id,
                    name: group.name,
                    URL: group.URL
                }
            })
            if(groups.length > 0) {
                let options = '';
                groups.forEach(group => options += `<option value="${group._id}">${group.name}</option>`)
                $('#HG_GroupSelector').html(options);
            }
        } else {
            $('#userID').text('nobody');
            $('#HGDash').hide();
            $('#HGMessage').show();
            $('#HG_GroupSelector').html('<option>No Group Found!</option>')
        }
    }
    function validateUser() {
        sendMessage("validateUser")
            .then(response => setUser(response.user))
    }
}

$(document).ready(function () {
    initiateHGRendering();
})
