function trace_examples(field)
%TRACE_EXAMPLES Export all six examples or select one, e.g. trace_examples('rf').
% Illustrative calculations except for the eight labelled discharge readings.
% This is teaching code, not the authors' original simulation software.
fields = {'analog','fractional','rf','agriculture','power','signals'};
if nargin > 0
    fields = {validatestring(field, fields)};
end
folder = fullfile(pwd, 'teaching_traces_matlab');
if ~exist(folder, 'dir')
    mkdir(folder);
end
for k = 1:numel(fields)
    area = fields{k};
    n = 0:100;
    switch area
        case {'analog','fractional'}
            x = logspace(1,5,101);
            z = 1i*x/1000;
            h = 1./(1+z);
            if strcmp(area,'analog')
                g = h./(1+z/5);
                names = {'Single pole','Two poles'};
            else
                g = 1./(1+z.^0.75);
                names = {'Order 1','Order 0.75'};
            end
            y = 20*log10(abs(h));
            ref = 20*log10(abs(g));
            labels = {'Frequency (Hz)','Gain (dB)'};
        case 'rf'
            x = 2*n-100;
            gamma = @(r) abs((r+1i*x-50)./(r+1i*x+50));
            y = gamma(50);
            ref = gamma(100);
            labels = {'Reactance (ohm)','|Gamma|'};
            names = {'R = 50 ohm','R = 100 ohm'};
        case 'agriculture'
            % Labelled points in Fig. 5, DOI 10.46578/humder.1210812.
            x = [0 6 12 18 24 30 36 38];
            y = [5 4.6 4.1 3.3 2.4 1.5 0.8 0.5];
            ref = 5-4.5*x/38;
            labels = {'Time (h)','Voltage (V)'};
            names = {'Figure 5','Endpoint line'};
        case 'power'
            x = 0.008*n;
            y = 12*x;
            ref = 12./(1-x);
            labels = {'Duty ratio','Ideal voltage (V)'};
            names = {'Buck','Boost'};
        case 'signals'
            x = n;
            y = sin(2*pi*n/25)+0.3*cos(2*pi*n/5);
            ref = conv([y(1) y(1) y y(end) y(end)],ones(1,5)/5,'valid');
            labels = {'Sample','Amplitude'};
            names = {'Input','Five-point mean'};
    end
    handle = figure('Name',area,'Position',[100 100 1050 610]);
    ax = axes('Parent',handle);
    plot(ax,x,y,'LineWidth',2,'DisplayName',names{1});
    hold(ax,'on');
    plot(ax,x,ref,'--','LineWidth',2,'DisplayName',names{2});
    if any(strcmp(area,{'analog','fractional'}))
        set(ax,'XScale','log');
    end
    xlabel(ax,labels{1});
    ylabel(ax,labels{2});
    title(ax,area);
    grid(ax,'on');
    legend(ax,'show','Location','best');
    set(findall(handle,'-property','FontSize'),'FontSize',18);
    savefig(handle,fullfile(folder,[area '.fig']));
    writematrix([x(:) y(:) ref(:)], fullfile(folder,[area '.csv']));
end
end
