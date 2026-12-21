const MAILCHIMP_POST_JSON = "https://carolinahorsepark.us7.list-manage.com/subscribe/post-json";
const MAILCHIMP_U = "0fbf604cbb4c808021d0fd0f5";
const MAILCHIMP_ID = "4dcd10dc06";
const MAILCHIMP_F_ID = "0057c7e4f0";
const MAILCHIMP_HONEYPOT = "b_0fbf604cbb4c808021d0fd0f5_4dcd10dc06";

type MailchimpResponse = {
  result: string;
  msg: string;
};

function isAlreadySubscribed(message: string) {
  return /already subscribed/i.test(message.replace(/<[^>]+>/g, " "));
}

function splitName(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ") || firstName;
  return { firstName, lastName };
}

export function subscribeToMailchimp(email: string, name = ""): Promise<void> {
  return new Promise((resolve, reject) => {
    const callbackName = `chpMailchimp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const callbacks = window as unknown as Record<string, ((data: MailchimpResponse) => void) | undefined>;
    const { firstName, lastName } = splitName(name);

    const cleanup = () => {
      window.clearTimeout(timeoutId);
      delete callbacks[callbackName];
      script.remove();
    };

    const timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("Mailchimp request timed out."));
    }, 10000);

    callbacks[callbackName] = (data) => {
      cleanup();
      if (data.result === "success" || isAlreadySubscribed(data.msg ?? "")) {
        resolve();
        return;
      }
      reject(new Error(data.msg || "Mailchimp signup failed."));
    };

    const params = new URLSearchParams({
      u: MAILCHIMP_U,
      id: MAILCHIMP_ID,
      f_id: MAILCHIMP_F_ID,
      EMAIL: email,
      FNAME: firstName,
      LNAME: lastName,
      [MAILCHIMP_HONEYPOT]: "",
      c: callbackName,
    });

    script.src = `${MAILCHIMP_POST_JSON}?${params.toString()}`;
    script.onerror = () => {
      cleanup();
      reject(new Error("Mailchimp request failed."));
    };
    document.body.appendChild(script);
  });
}
